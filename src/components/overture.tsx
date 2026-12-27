"use client";
import { useEffect, useRef } from "react";
import { Clapperboard, ArrowRight } from "lucide-react";
import styles from "./overture.module.css";

// Set the cue before the first paint. With scripting disabled the content is immediately accessible.
const cue = `try {
  if (!location.hash && !location.search && scrollY < 5 &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches &&
    !sessionStorage.getItem('studio-intro')) {
      sessionStorage.setItem('studio-intro','seen');
      document.currentScript.dataset.playing = 'true';
  }
} catch {}`;
export function Overture() {
  const marker = useRef<HTMLScriptElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const replay = useRef<HTMLButtonElement>(null);
  function stop() {
    const layer = screen.current;
    if (!layer || !marker.current?.dataset.playing) return;
    const focused = layer.contains(document.activeElement);
    delete marker.current.dataset.playing;
    window.dispatchEvent(new Event("studio-intro-end"));
    if (focused) replay.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    const layer = screen.current;
    if (!layer) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    if (scrollY > 4 || reduce.matches || getComputedStyle(layer).visibility === "hidden") stop();
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") stop();
    };
    const focus = (event: FocusEvent) => {
      if (!layer.contains(event.target as Node)) stop();
    };
    window.addEventListener("keydown", escape);
    window.addEventListener("scroll", stop, { passive: true });
    window.addEventListener("focusin", focus);
    reduce.addEventListener("change", stop);
    return () => {
      window.removeEventListener("keydown", escape);
      window.removeEventListener("scroll", stop);
      window.removeEventListener("focusin", focus);
      reduce.removeEventListener("change", stop);
    };
  }, []);
  return (
    <>
      <button
        type="button"
        ref={replay}
        className={styles.replay}
        aria-label="Replay cinematic intro"
        title="Replay cinematic intro"
        onClick={() => {
          if (screen.current && marker.current) {
            marker.current.dataset.playing = "true";
            screen.current
              .querySelector("button")
              ?.focus({ preventScroll: true });
          }
        }}
      >
        <Clapperboard size={18} />
      </button>
      <script
        ref={marker}
        suppressHydrationWarning
        className={styles.cue}
        dangerouslySetInnerHTML={{ __html: cue }}
      />
      <div
        ref={screen}
        data-studio-intro=""
        className={styles.screen}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) stop();
        }}
      >
        <div className={styles.title} aria-hidden="true">
          <svg viewBox="0 0 210 62" width="210" height="62" fill="none">
            <path d="M3 53H207" stroke="currentColor" opacity=".52" />
            <path
              d="M63 53a42 42 0 0 1 84 0"
              stroke="currentColor"
              strokeWidth="2"
              pathLength="1"
            />
            <circle cx="105" cy="39" r="9" fill="currentColor" />
          </svg>
          <strong>DelighTech</strong>
          <span>Design &amp; Engineering</span>
        </div>
        <button onClick={stop}>
          Skip intro <ArrowRight size={17} />
        </button>
      </div>
    </>
  );
}
