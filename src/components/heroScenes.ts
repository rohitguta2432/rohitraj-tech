import type { StaticImageData } from "next/image";
// The stills are imported, not referenced by their /images path, so they get
// content-hashed URLs with a one-year immutable cache (see HeroFilm's poster).
import orbitWide from "../../public/images/hero/orbit-wide.webp";
import orbitTall from "../../public/images/hero/orbit-tall.webp";
import novaWide from "../../public/images/hero/nova-wide.webp";
import novaTall from "../../public/images/hero/nova-tall.webp";
import signalWide from "../../public/images/hero/signal-wide.webp";
import signalTall from "../../public/images/hero/signal-tall.webp";
import awakeWide from "../../public/images/hero/awake-wide.webp";
import awakeTall from "../../public/images/hero/awake-tall.webp";

/**
 * The hero's backgrounds, one per visit to the home page.
 *
 * Scene 0 is Megacity Awakening, the live WebGL film whose story the rest of the
 * home page tells. Every first visit opens on the Meet Nova video and every
 * later one moves on to the next, so a visitor sees all five before any comes
 * back. The
 * others are looping videos rendered from two companion three.js scenes (the
 * Orbit rain district and the Synthetic City), with no text in the picture so the
 * hero copy sits over them, and a second of crossfade at the end so the loop has
 * no seam. Each comes in a 16:9 cut for landscape screens and a 9:16 cut for
 * portrait ones, and its still is the video's first frame, so playback starts
 * without a jump.
 */
export interface VideoScene {
    id: string;
    /** What the HUD reads beside the clock while this scene plays. */
    label: string;
    still: { wide: StaticImageData; tall: StaticImageData };
    src: { wide: string; tall: string };
}

const scene = (id: string, label: string, wide: StaticImageData, tall: StaticImageData): VideoScene => ({
    id,
    label,
    still: { wide, tall },
    src: { wide: `/videos/hero/${id}-wide.mp4`, tall: `/videos/hero/${id}-tall.mp4` },
});

export const VIDEO_SCENES: readonly VideoScene[] = [
    scene("orbit", "Rain district", orbitWide, orbitTall),
    scene("nova", "Meet Nova", novaWide, novaTall),
    scene("signal", "Signal flow", signalWide, signalTall),
    scene("awake", "A city awake", awakeWide, awakeTall),
];

/** The film plus every video. */
export const SCENE_COUNT = VIDEO_SCENES.length + 1;

/** Portrait screens get the tall cut, in both the still and the video. */
export const TALL_QUERY = "(max-aspect-ratio: 4/5)";

const KEY = "rr-hero-scene";

/**
 * Where everyone starts: the Meet Nova video (the robot), the owner's pick for the
 * first impression (2026-12-19; it was the Rain District from 2026-12-13).
 */
export const FIRST_SCENE = VIDEO_SCENES.findIndex((v) => v.id === "nova") + 1;

/**
 * The scene after the one stored last time. With nothing usable stored (a first
 * visit, or a browser that forgets, such as a private window or an app's
 * built-in browser) it is the first scene.
 */
export function sceneAfter(last: string | null): number {
    const n = last === null ? NaN : Number(last);
    return Number.isInteger(n) && n >= 0 ? (n + 1) % SCENE_COUNT : FIRST_SCENE;
}

/**
 * Pick this visit's scene and remember it, so the next visit (a reload, or coming
 * back through a link) moves on to the next one. Where storage is blocked every
 * visit is the first scene.
 */
export function pickScene(): number {
    try {
        const next = sceneAfter(window.localStorage.getItem(KEY));
        window.localStorage.setItem(KEY, String(next));
        return next;
    } catch {
        return FIRST_SCENE;
    }
}
