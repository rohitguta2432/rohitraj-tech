#!/usr/bin/env bash
# Audit all sitemap URLs for index status via GSC URL Inspection API,
# then submit non-indexed ones to IndexNow (Bing/Yandex). The Google Indexing
# API is deliberately not used: Google only honours it for JobPosting /
# BroadcastEvent pages, so its 200 OK for blog posts means nothing.
#
# Usage:
#   ./scripts/reindex-missing.sh              # full audit + submit
#   ./scripts/reindex-missing.sh --dry-run    # audit only, print, no submit
#   ./scripts/reindex-missing.sh --inspect-only  # alias for --dry-run
#
# Requires: ~/.config/gsc/indexing-sa.json (see docs/google-indexing-setup.md)

set -euo pipefail
trap 'rc=$?; echo "[$(date "+%F %T")] === reindex finished (exit $rc) ==="' EXIT

# Read-only requests can be retried after a connection reset. A regular output
# file lets curl discard partial responses before a retry, keeping JSON valid.
read_request() {
  local response_file rc
  response_file=$(mktemp -t seo-reindex-response)
  if curl --silent --show-error --fail-with-body \
    --retry 3 --retry-all-errors --retry-delay 2 --retry-max-time 180 \
    --connect-timeout 10 --max-time 45 --output "$response_file" "$@"; then
    cat "$response_file"
    rm -f "$response_file"
  else
    rc=$?
    rm -f "$response_file"
    return "$rc"
  fi
}

HOST="rohitraj.tech"
SITE_URL="sc-domain:${HOST}"
SA_KEY="${GOOGLE_INDEXING_KEY_FILE:-$HOME/.config/gsc/indexing-sa.json}"
SITEMAP_URL="https://${HOST}/sitemap.xml"
INDEXNOW_KEY="fa4a18743acca1eb87d790a528b762fb"
DRY_RUN=0

if [[ "${1:-}" =~ ^(--dry-run|--inspect-only)$ ]]; then
  DRY_RUN=1
fi

if [ ! -f "${SA_KEY}" ]; then
  echo "ERROR: SA key not found at ${SA_KEY}"
  echo "Run docs/google-indexing-setup.md setup first."
  exit 1
fi

echo "[$(date '+%F %T')] === reindex starting ==="
echo "==> Reindex audit pipeline"
echo "    site=${SITE_URL}"
echo "    dry_run=${DRY_RUN}"

# ---------- Step 1: Fetch all URLs from sitemap ----------
echo
echo "--- Fetching sitemap ---"
URLS=()
if ! SITEMAP=$(read_request "${SITEMAP_URL}"); then
  echo "ERROR: Failed to fetch sitemap after retries"
  exit 1
fi
while IFS= read -r url; do
  URLS+=("$url")
done < <(printf '%s' "$SITEMAP" | grep -o '<loc>[^<]*' | sed 's/<loc>//')
echo "    ${#URLS[@]} URL(s) in sitemap"
if [ "${#URLS[@]}" -eq 0 ]; then
  echo "ERROR: Sitemap contained no URLs; audit incomplete"
  exit 1
fi

# ---------- Step 2: Get OAuth token (combined scopes) ----------
echo
echo "--- Authenticating service account ---"
TOKEN=$(python3 - "${SA_KEY}" <<'PY'
import json, sys, time, base64, urllib.request, urllib.parse
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding

sa = json.load(open(sys.argv[1]))
now = int(time.time())
header = base64.urlsafe_b64encode(json.dumps({"alg":"RS256","typ":"JWT"}).encode()).rstrip(b"=")
claim = base64.urlsafe_b64encode(json.dumps({
    "iss": sa["client_email"],
    "scope": "https://www.googleapis.com/auth/webmasters.readonly",
    "aud": "https://oauth2.googleapis.com/token",
    "exp": now+3600, "iat": now,
}).encode()).rstrip(b"=")
si = header + b"." + claim
pk = serialization.load_pem_private_key(sa["private_key"].encode(), password=None)
sig = pk.sign(si, padding.PKCS1v15(), hashes.SHA256())
jwt = si + b"." + base64.urlsafe_b64encode(sig).rstrip(b"=")
data = urllib.parse.urlencode({"grant_type":"urn:ietf:params:oauth:grant-type:jwt-bearer","assertion":jwt.decode()}).encode()
print(json.loads(urllib.request.urlopen(urllib.request.Request("https://oauth2.googleapis.com/token", data=data), timeout=20).read())["access_token"])
PY
)

if [ -z "${TOKEN}" ]; then
  echo "ERROR: Failed to obtain access token"
  exit 1
fi
echo "    OK"

# ---------- Step 3: URL Inspection for each URL ----------
echo
echo "--- Inspecting ${#URLS[@]} URLs (this can take a few minutes) ---"

INDEXED=()
NOT_INDEXED=()
ERRORS=()

INSPECT_PAYLOAD_TPL='{"inspectionUrl":"%s","siteUrl":"%s"}'

for u in "${URLS[@]}"; do
  payload=$(printf "${INSPECT_PAYLOAD_TPL}" "${u}" "${SITE_URL}")
  if ! resp=$(read_request -X POST "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect" \
    -H "Authorization: Bearer ${TOKEN}" \
    -H "Content-Type: application/json" \
    -d "${payload}"); then
    ERRORS+=("${u}")
    printf "  [!] %s — request failed after retries; continuing audit\n" "${u}"
    sleep 0.3
    continue
  fi
  verdict=$(echo "${resp}" | python3 -c "import json,sys; d=json.load(sys.stdin); print(d.get('inspectionResult',{}).get('indexStatusResult',{}).get('verdict','UNKNOWN'))" 2>/dev/null || echo "ERROR")
  coverage=$(echo "${resp}" | python3 -c "import json,sys; d=json.load(sys.stdin); print(d.get('inspectionResult',{}).get('indexStatusResult',{}).get('coverageState','-'))" 2>/dev/null || echo "-")

  if [ "${verdict}" = "PASS" ]; then
    INDEXED+=("${u}")
    printf "  [✓] %s\n" "${u}"
  elif [ "${verdict}" = "ERROR" ] || [ "${verdict}" = "UNKNOWN" ]; then
    ERRORS+=("${u}")
    printf "  [!] %s — API error\n" "${u}"
    echo "      ${resp}" | head -c 200; echo
  else
    NOT_INDEXED+=("${u}|${verdict}|${coverage}")
    printf "  [✗] %s — %s (%s)\n" "${u}" "${verdict}" "${coverage}"
  fi

  # Light throttle to avoid rate-limit
  sleep 0.3
done

# ---------- Step 4: Summary ----------
echo
echo "==> Audit summary"
echo "    Indexed:     ${#INDEXED[@]}"
echo "    Not indexed: ${#NOT_INDEXED[@]}"
echo "    Errors:      ${#ERRORS[@]}"
echo "    Total:       ${#URLS[@]}"

if [ "${#NOT_INDEXED[@]}" -eq 0 ]; then
  echo
  if [ "${#ERRORS[@]}" -gt 0 ]; then
    echo "ERROR: Audit incomplete — ${#ERRORS[@]} URL(s) could not be inspected."
    exit 1
  fi
  echo "==> Nothing to submit — all sitemap URLs already indexed."
  exit 0
fi

# ---------- Step 5: Submit non-indexed via IndexNow ----------
echo
echo "==> Non-indexed URLs:"
TO_SUBMIT=()
for entry in "${NOT_INDEXED[@]}"; do
  u="${entry%%|*}"
  rest="${entry#*|}"
  echo "    ${u}  [${rest}]"
  TO_SUBMIT+=("${u}")
done

if [ "${DRY_RUN}" -eq 1 ]; then
  echo
  echo "==> Dry-run: skipping submission. ${#TO_SUBMIT[@]} URLs would have been submitted."
  if [ "${#ERRORS[@]}" -gt 0 ]; then
    echo "ERROR: Audit incomplete — ${#ERRORS[@]} URL(s) could not be inspected."
    exit 1
  fi
  exit 0
fi

echo
echo "==> Submitting ${#TO_SUBMIT[@]} non-indexed URLs to IndexNow..."
URL_JSON=$(printf '"%s",' "${TO_SUBMIT[@]}" | sed 's/,$//')
PAYLOAD="{\"host\":\"${HOST}\",\"key\":\"${INDEXNOW_KEY}\",\"keyLocation\":\"https://${HOST}/${INDEXNOW_KEY}.txt\",\"urlList\":[${URL_JSON}]}"
if ! curl --silent --show-error --fail --connect-timeout 10 --max-time 60 \
  -o /dev/null -w "    IndexNow HTTP %{http_code}\n" \
  -X POST "https://api.indexnow.org/indexnow" \
  -H "Content-Type: application/json; charset=utf-8" \
  --data "${PAYLOAD}"; then
  echo "ERROR: IndexNow request failed"
  exit 1
fi

if [ "${#ERRORS[@]}" -gt 0 ]; then
  echo "ERROR: Audit incomplete — ${#ERRORS[@]} URL(s) could not be inspected."
  exit 1
fi

echo
echo "==> Done."
