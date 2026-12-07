import { useEffect, useRef } from "react";

/**
 * Scroll-scrubbed video engine.
 *
 * Scroll position is mapped to the video timeline and written to
 * `video.currentTime`. The video is never played: no `play()`, no `loop`,
 * no autoplay — the browser stays paused and we only seek.
 *
 * Performance model:
 * - the passive scroll listener only records a *target* progress and makes
 *   sure the rAF loop is running;
 * - every timeline write happens inside requestAnimationFrame, so seeks are
 *   aligned with the browser's paint cycle;
 * - the rendered progress eases toward the target (exponential smoothing) so
 *   a fast flick does not jump frames, while the smoothing factor stays high
 *   enough to feel directly attached to the scroll;
 * - a seek is skipped while a previous seek is still in flight and when the
 *   delta is below half a frame, which caps the seek rate at what the decoder
 *   can actually serve instead of flooding it;
 * - nothing is stored in React state, so scrolling never re-renders the page.
 *
 * Encoding note: the source clips are re-encoded with a keyframe every 4th
 * frame (`-g 4 -keyint_min 4 -sc_threshold 0`, faststart, no audio). Dense
 * keyframes are what make random-access seeking instant; a clip with a single
 * keyframe has to decode from frame 0 on every seek and will stutter badly.
 */

const SMOOTHING = 0.2; // easing toward the scroll target (0..1 per frame)
const MIN_SEEK_DELTA = 0.02; // seconds — ignore seeks smaller than ~half a frame
const COPY_FADE_END = 0.16; // progress at which the hero copy has fully faded

const clamp01 = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);

export function useScrollScrubVideo(enabled: boolean) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!enabled || !section || !video) return;

    let frame = 0;
    let target = 0;
    let current = 0;
    let written = -1;
    let paintedKey = "";
    let sectionTop = 0;
    let travel = 1;
    let duration = Number.isFinite(video.duration) ? video.duration : 0;

    const measure = () => {
      const rect = section.getBoundingClientRect();
      sectionTop = rect.top + window.scrollY;
      travel = Math.max(1, rect.height - window.innerHeight);
    };

    const paint = () => {
      const key = current.toFixed(4);
      if (key === paintedKey) return;
      paintedKey = key;

      const copy = copyRef.current;
      if (copy) {
        const fade = clamp01(1 - current / COPY_FADE_END);
        copy.style.opacity = fade.toFixed(3);
        copy.style.transform = `translate3d(0, ${(-current * 40).toFixed(2)}px, 0)`;
        copy.style.pointerEvents = fade < 0.2 ? "none" : "";
      }
      if (cueRef.current) {
        cueRef.current.style.opacity = clamp01(1 - current / 0.05).toFixed(3);
      }
    };

    const seek = (force = false) => {
      if (!duration) return;
      const time = current * duration;
      const delta = Math.abs(time - written);
      if (force ? delta < 0.002 : video.seeking || delta < MIN_SEEK_DELTA) return;
      written = time;
      try {
        video.currentTime = time;
      } catch {
        /* metadata not ready yet — the next tick retries */
      }
    };

    const tick = () => {
      const diff = target - current;
      if (Math.abs(diff) > 0.0002) current += diff * SMOOTHING;
      else current = target;

      paint();
      seek();

      const busy =
        Math.abs(target - current) > 0.0002 ||
        video.seeking ||
        (duration > 0 && Math.abs(current * duration - written) > MIN_SEEK_DELTA);

      if (busy) {
        frame = requestAnimationFrame(tick);
      } else {
        frame = 0;
        seek(true);
      }
    };

    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = clamp01((window.scrollY - sectionTop) / travel);
      start();
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    const onMeta = () => {
      duration = Number.isFinite(video.duration) ? video.duration : 0;
      written = -1;
      seek(true);
    };

    // A paused, muted clip must never start playing on its own.
    const onPlay = () => video.pause();

    measure();
    target = clamp01((window.scrollY - sectionTop) / travel);
    current = target;
    paint();
    seek(true);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onScroll);
    video.addEventListener("loadedmetadata", onMeta);
    video.addEventListener("canplaythrough", onMeta);
    video.addEventListener("seeked", start);
    video.addEventListener("play", onPlay);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onScroll);
      video.removeEventListener("loadedmetadata", onMeta);
      video.removeEventListener("canplaythrough", onMeta);
      video.removeEventListener("seeked", start);
      video.removeEventListener("play", onPlay);
    };
  }, [enabled]);

  return { sectionRef, videoRef, copyRef, cueRef };
}
