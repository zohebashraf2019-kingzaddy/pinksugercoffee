"use client";

import { useEffect, useRef, useState } from "react";

const SOUND_EVENT = "psc-reel-sound";

/**
 * Vertical clip. Starts muted (browsers block autoplay with sound) and autoplays
 * only while on screen, unless the visitor prefers reduced motion.
 * Play/pause and sound on/off buttons are always available.
 * Only one reel plays sound at a time.
 */
export default function Reel({ src, poster, caption }: { src: string; poster: string; caption: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    // Another reel turned its sound on → mute this one.
    const onOtherSound = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== src) {
        video.muted = true;
        setMuted(true);
      }
    };
    window.addEventListener(SOUND_EVENT, onOtherSound);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let io: IntersectionObserver | undefined;
    if (!reduce) {
      io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !userPaused.current) video.play().catch(() => {});
          else video.pause();
        },
        { threshold: 0.4 }
      );
      io.observe(video);
    }
    return () => {
      io?.disconnect();
      window.removeEventListener(SOUND_EVENT, onOtherSound);
    };
  }, [src]);

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    const turnOn = v.muted;
    v.muted = !turnOn;
    setMuted(!turnOn);
    if (turnOn) {
      window.dispatchEvent(new CustomEvent(SOUND_EVENT, { detail: src }));
      if (v.paused) {
        userPaused.current = false;
        v.play().catch(() => {});
      }
    }
  };

  return (
    <figure className="reel">
      <div className={`reel__frame${!muted ? " reel__frame--sound" : ""}`}>
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label={caption}
        />
        <button type="button" className="reel__btn reel__btn--sound" onClick={toggleSound} aria-pressed={!muted}>
          <SoundIcon on={!muted} />
          <span className="sr-only">Sound for video: {caption}</span>
        </button>
        <button type="button" className="reel__btn" onClick={togglePlay}>
          <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
          <span className="sr-only">
            {playing ? "Pause" : "Play"} video: {caption}
          </span>
        </button>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
      {on ? (
        <>
          <path d="M16.5 8.5a5 5 0 0 1 0 7" />
          <path d="M19 6a8.5 8.5 0 0 1 0 12" />
        </>
      ) : (
        <>
          <path d="M17 9l5 6" />
          <path d="M22 9l-5 6" />
        </>
      )}
    </svg>
  );
}
