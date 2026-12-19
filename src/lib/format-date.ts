/** "2026-10-24" → "Oct 24, 2026", or "October 24, 2026" with month "long".
 *  Post dates are calendar dates, so they are read and printed in UTC: a build
 *  machine west of Greenwich would otherwise print the day before. */
export function formatDate(iso: string, month: "short" | "long" = "short"): string {
    return new Date(iso).toLocaleDateString("en-US", {
        year: "numeric",
        month,
        day: "numeric",
        timeZone: "UTC",
    });
}
