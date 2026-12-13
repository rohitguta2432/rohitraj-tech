"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import DuckBot from "@/components/brand/DuckBot";
import type { Film } from "@/components/megacity/engine";
import { FILM_DURATION, phaseAt } from "@/components/megacity/timeline";
import { pickScene, TALL_QUERY, VIDEO_SCENES } from "@/components/heroScenes";
// Imported, not referenced by its /images path: the bundler serves it from a
// content-hashed URL with a one-year immutable cache, where files requested
// straight from public/ are only cached for five seconds by the host.
import poster from "../../public/images/megacity/poster.webp";

type Status = "idle" | "loading" | "ready" | "failed";

/** What the hero needs from whatever plays behind it: the live film or a video. */
type Player = Pick<Film, "play" | "pause" | "isPlaying" | "dispose">;

interface FilmControls {
    status: Status;
    playing: boolean;
    /** The HUD's chapter while a video scene plays; null while the film names its own. */
    label: string | null;
    togglePlay: () => void;
    /** Hear the film's clock every frame, without re-rendering anything. */
    onFrame: (listener: (t: number) => void) => () => void;
}

const FilmContext = createContext<FilmControls | null>(null);

/**
 * Play a looping, muted background video through the same controls as the film.
 * Nothing is downloaded until the first play(), so a visitor who never starts it
 * (reduced motion) only ever loads its still.
 */
function videoPlayer(
    el: HTMLVideoElement,
    src: string,
    { onPlayState, onFrame }: { onPlayState: (playing: boolean) => void; onFrame: (t: number) => void },
): Player {
    let raf = 0;
    const tick = () => {
        onFrame(el.currentTime);
        raf = requestAnimationFrame(tick);
    };
    const playingNow = () => {
        onPlayState(true);
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(tick);
    };
    const paused = () => {
        onPlayState(false);
        cancelAnimationFrame(raf);
    };
    el.addEventListener("playing", playingNow);
    el.addEventListener("pause", paused);
    // React leaves the muted attribute off the element, and browsers only autoplay muted video.
    el.muted = true;
    return {
        play: () => {
            if (!el.getAttribute("src")) el.src = src;
            // Refused autoplay (iOS Low Power Mode) keeps the still and offers the play button.
            el.play().catch(paused);
        },
        pause: () => el.pause(),
        isPlaying: () => !el.paused,
        dispose: () => {
            cancelAnimationFrame(raf);
            el.removeEventListener("playing", playingNow);
            el.removeEventListener("pause", paused);
            el.pause();
        },
    };
}

/**
 * The hero's moving background: on a first visit the Rain District video, and on
 * each visit after that the next scene in `heroScenes`, Megacity Awakening (drawn
 * live behind the copy) among them.
 *
 * The hero text stays server-rendered on top, so the headline is still the first
 * thing to paint and the page reads the same with the film off. Underneath sits a
 * poster frame (the film's opening shot) that the live canvas cross-fades over once
 * it is ready. Starting the film is deliberately late: three.js is only fetched after
 * the page has loaded — soon after on desktops, and on phones only at the visitor's
 * first touch, or after a few seconds — so it never competes with the hero for
 * bandwidth or main-thread time. It pauses whenever the hero is off screen, and
 * reduced-motion visitors get the film's final frame as a still until they press play.
 *
 * Storage only exists in the browser, so the visit's scene is picked after
 * hydration: the server paints the film's poster, and a video scene's still fades
 * in over it. The video keeps the film's timing — loaded after the page, paused
 * off screen — and reduced-motion visitors get its still until they press play.
 */
export function HeroFilm({ className, children }: { className: string; children: ReactNode }) {
    const sectionRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const filmRef = useRef<Player | null>(null);
    const userPaused = useRef(false);
    const frameListeners = useRef(new Set<(t: number) => void>());
    const picked = useRef<number | null>(null);
    const [scene, setScene] = useState<number | null>(null);
    const [status, setStatus] = useState<Status>("idle");
    const [playing, setPlaying] = useState(false);
    const video = scene ? VIDEO_SCENES[scene - 1] : null;

    useEffect(() => {
        // Held in a ref so a re-run effect (Strict Mode) does not advance the rotation twice.
        picked.current ??= pickScene();
        setScene(picked.current);
    }, []);

    useEffect(() => {
        const section = sectionRef.current;
        const canvas = canvasRef.current;
        const el = videoRef.current;
        if (scene === null || !section || !(canvas || el)) return;
        if (typeof window.matchMedia !== "function" || typeof IntersectionObserver === "undefined") return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const lite = window.matchMedia("(pointer: coarse)").matches || Math.min(window.innerWidth, window.innerHeight) < 600;
        const clip = scene > 0 ? VIDEO_SCENES[scene - 1] : null;
        // Real input only: a touch or wheel always precedes a user's scroll, while bare
        // scroll events also fire from the router's own scroll handling on load.
        const triggers = ["pointerdown", "touchstart", "keydown", "wheel"] as const;
        let cancelled = false;
        let booted = false;
        let onScreen = true;
        let autoPaused = false;
        let timer = 0;

        const disarm = () => {
            window.clearTimeout(timer);
            for (const t of triggers) window.removeEventListener(t, soon);
        };
        const onFrame = (t: number) => frameListeners.current.forEach((listener) => listener(t));
        const start = (player: Player) => {
            if (cancelled) {
                player.dispose();
                return;
            }
            filmRef.current = player;
            setStatus("ready");
            if (reduce) return;
            if (onScreen) player.play();
            else autoPaused = true;
        };
        const boot = () => {
            if (booted || cancelled) return;
            booted = true;
            disarm();
            setStatus("loading");
            if (clip && el) {
                const tall = window.matchMedia(TALL_QUERY).matches;
                start(videoPlayer(el, tall ? clip.src.tall : clip.src.wide, { onPlayState: setPlaying, onFrame }));
                return;
            }
            if (!canvas) return;
            import("@/components/megacity/engine")
                // A background sits under copy, so it runs a touch brighter with a lighter vignette.
                .then(({ createFilm }) => createFilm(canvas, {
                    lite,
                    exposure: 1.45,
                    vignette: 0.78,
                    onPlayState: setPlaying,
                    onFrame,
                }),
            )
                .then((film) => {
                    // Reduced motion: the film's final frame stands in as the still.
                    if (reduce) film.seek(FILM_DURATION);
                    start(film);
                })
                .catch(() => {
                    if (!cancelled) setStatus("failed");
                });
        };
        function soon() {
            if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(boot, { timeout: 2000 });
            else window.setTimeout(boot, 50);
        }
        const arm = () => {
            timer = window.setTimeout(soon, lite ? 3500 : 900);
            for (const t of triggers) window.addEventListener(t, soon, { once: true, passive: true });
        };
        if (document.readyState === "complete") arm();
        else window.addEventListener("load", arm, { once: true });

        const io = new IntersectionObserver((entries) => {
            for (const e of entries) {
                onScreen = e.isIntersecting;
                const film = filmRef.current;
                if (!film) continue;
                if (!onScreen && film.isPlaying()) {
                    film.pause();
                    autoPaused = true;
                } else if (onScreen && autoPaused && !userPaused.current && !reduce) {
                    autoPaused = false;
                    film.play();
                }
            }
        });
        io.observe(section);

        return () => {
            cancelled = true;
            disarm();
            window.removeEventListener("load", arm);
            io.disconnect();
            filmRef.current?.dispose();
            filmRef.current = null;
        };
    }, [scene]);

    const label = video?.label ?? null;
    const controls = useMemo<FilmControls>(
        () => ({
            status,
            playing,
            label,
            onFrame: (listener) => {
                frameListeners.current.add(listener);
                return () => frameListeners.current.delete(listener);
            },
            togglePlay: () => {
                const film = filmRef.current;
                if (!film) return;
                if (film.isPlaying()) {
                    film.pause();
                    userPaused.current = true;
                } else {
                    film.play();
                    userPaused.current = false;
                }
            },
        }),
        [status, playing, label],
    );

    return (
        <FilmContext.Provider value={controls}>
            <section ref={sectionRef} className={className} data-film={status} data-scene={video?.id ?? "megacity"}>
                <div className="poster-film" aria-hidden="true">
                    {/* The opening frame, painted before the film exists; it doubles as the no-WebGL fallback. */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={poster.src} alt="" width={poster.width} height={poster.height} fetchPriority="high" decoding="async" />
                    {video ? (
                        <>
                            {/* The video's first frame, faded in over the film's poster once it has loaded. */}
                            <picture>
                                <source media={TALL_QUERY} srcSet={video.still.tall.src} width={video.still.tall.width} height={video.still.tall.height} />
                                <img
                                    className="poster-film-still"
                                    src={video.still.wide.src}
                                    alt=""
                                    width={video.still.wide.width}
                                    height={video.still.wide.height}
                                    decoding="async"
                                    onLoad={(e) => {
                                        e.currentTarget.dataset.on = "";
                                    }}
                                />
                            </picture>
                            <video ref={videoRef} muted playsInline loop preload="none" disablePictureInPicture disableRemotePlayback />
                        </>
                    ) : (
                        <canvas ref={canvasRef} />
                    )}
                </div>
                <div className="poster-scrim" aria-hidden="true" />
                <FilmHud />
                {children}
            </section>
        </FilmContext.Provider>
    );
}

interface HeroFilmControlsProps {
    playLabel: string;
    pauseLabel: string;
}

/**
 * The pause control for the background film. It stays out of sight until keyboard
 * focus reaches it — the first stop in the hero — so the hero carries no visible
 * chrome while moving content still has a pause (WCAG 2.2.2).
 */
export function HeroFilmControls({ playLabel, pauseLabel }: HeroFilmControlsProps) {
    const film = useContext(FilmContext);
    if (!film || film.status !== "ready") return null;
    const label = film.playing ? pauseLabel : playLabel;
    return (
        <button type="button" className="poster-film-pause" onClick={film.togglePlay}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                {film.playing ? <path d="M8 5v14M16 5v14" /> : <path d="M7 5l12 7-12 7z" />}
            </svg>
            {label}
        </button>
    );
}

const LETTERS = "ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#%&/<>";
const DIGITS = "0123456789";
// How many cycling glyphs run ahead of the decoded text.
const EDGE = 4;
const STEP_MS = 45;

/** One frame of a decode: "" shows the real letter, a glyph cycles over it, null holds its place blank. */
type Cell = string | null;

interface FilmScrambleProps {
    text: string;
    /** Wait this long after the film starts before decoding, to stagger lines. */
    delay?: number;
    /** Cycle digits only, for figures. */
    digits?: boolean;
    /**
     * Skip the film-start decode on phones. There the film starts seconds after the
     * copy has been read, so clearing a line that is already on screen reads as a glitch.
     */
    wideOnly?: boolean;
}

/**
 * Text that decodes over the film. The server paints the plain words; when the
 * film starts playing behind them, the line clears and types back in from the
 * left behind a short edge of cycling glyphs, so the copy "tunes in" with the
 * picture. Hovering replays it. Every letter keeps its real glyph in place
 * (hidden) while it is blank or cycling, so the line never changes width.
 * Screen readers only ever get the words, and reduced-motion visitors never see
 * the decode.
 */
export function FilmScramble({ text, delay = 0, digits = false, wideOnly = false }: FilmScrambleProps) {
    const film = useContext(FilmContext);
    const [frame, setFrame] = useState<Cell[] | null>(null);
    const raf = useRef(0);
    const wait = useRef(0);
    const played = useRef(false);

    const run = useCallback(
        (after = 0) => {
            if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
            cancelAnimationFrame(raf.current);
            window.clearTimeout(wait.current);
            const chars = [...text];
            const glyphs = digits ? DIGITS : LETTERS;
            const duration = Math.min(1100, 260 + chars.length * 55);
            const blank = chars.map((c) => (c === " " ? "" : null));
            const tick = (now: number, start: number, last: number) => {
                const p = (now - start) / duration;
                if (p >= 1) {
                    setFrame(null);
                    return;
                }
                if (now - last >= STEP_MS) {
                    last = now;
                    // The edge runs from off the left to past the end, so the first
                    // and last letters both get a full spin.
                    const head = p * (chars.length + EDGE);
                    setFrame(
                        chars.map((c, i) =>
                            c === " " || i < head - EDGE ? "" : i < head ? glyphs[Math.floor(Math.random() * glyphs.length)] : null,
                        ),
                    );
                }
                raf.current = requestAnimationFrame((n) => tick(n, start, last));
            };
            const begin = () => {
                raf.current = requestAnimationFrame((now) => tick(now, now, -Infinity));
            };
            if (after > 0) {
                // Clear a staggered line with the first one, so it does not sit decoded, then blank, then decode.
                raf.current = requestAnimationFrame(() => {
                    setFrame(blank);
                    wait.current = window.setTimeout(begin, after);
                });
            } else begin();
        },
        [text, digits],
    );

    // Decode once, the moment the film starts playing behind the copy.
    useEffect(() => {
        if (played.current || !film?.playing) return;
        played.current = true;
        if (wideOnly && window.matchMedia?.("(max-width: 720px)").matches) return;
        run(delay);
    }, [film?.playing, run, delay, wideOnly]);

    useEffect(
        () => () => {
            cancelAnimationFrame(raf.current);
            window.clearTimeout(wait.current);
        },
        [],
    );

    return (
        <span className="film-scramble" onPointerEnter={(e) => e.pointerType === "mouse" && run()}>
            {frame ? (
                <>
                    <span className="sr-only">{text}</span>
                    <span aria-hidden="true">
                        {[...text].map((c, i) =>
                            frame[i] === "" ? (
                                c
                            ) : (
                                <span key={i} className="film-scramble-cell">
                                    <span className="film-scramble-real">{c}</span>
                                    {frame[i] && <span className="film-scramble-glyph">{frame[i]}</span>}
                                </span>
                            ),
                        )}
                    </span>
                </>
            ) : (
                text
            )}
        </span>
    );
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * A camera operator's frame over the film: corner marks, where the shot is from,
 * and the film's own clock and chapter, read straight off the engine each frame
 * (written to the DOM, not through React state). Decorative, so hidden from
 * assistive tech; the chapter names come from the shared timeline.
 */
function FilmHud() {
    const film = useContext(FilmContext);
    const clock = useRef<HTMLSpanElement>(null);
    const onFrame = film?.onFrame;
    const label = film?.label ?? null;
    const chapter = useCallback((t: number) => (label ?? phaseAt(t)).toUpperCase(), [label]);

    useEffect(() => {
        if (!onFrame) return;
        let shown = "";
        return onFrame((t) => {
            const text = `T+${pad(Math.floor(t))}.${Math.floor((t % 1) * 10)} / ${chapter(t)}`;
            if (text !== shown && clock.current) clock.current.textContent = shown = text;
        });
    }, [onFrame, chapter]);

    return (
        <div className="poster-hud" aria-hidden="true">
            <span className="poster-hud-corner" data-at="tl" />
            <span className="poster-hud-corner" data-at="tr" />
            <span className="poster-hud-corner" data-at="bl" />
            <span className="poster-hud-corner" data-at="br" />
            <span className="poster-hud-read" data-at="tl">
                <FilmScramble text="BLR 12.97N 77.59E" delay={200} />
            </span>
            <span className="poster-hud-read" data-at="tr">
                <span className="poster-hud-live" />
                {/* Keyed by scene: the clock's text is written straight to the DOM each frame, so a new scene gets a fresh node rather than React patching one it no longer owns. */}
                <span ref={clock} key={label ?? "film"}>{`T+00.0 / ${chapter(0)}`}</span>
            </span>
        </div>
    );
}

/** The duck robot on the counter rail, walking only while the film plays. */
export function FilmDuck() {
    const film = useContext(FilmContext);
    return <DuckBot walking={!!film?.playing} />;
}
