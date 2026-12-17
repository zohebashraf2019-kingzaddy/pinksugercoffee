"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Muted vertical clip. Autoplays only while on screen and only when the visitor
 * hasn't asked for reduced motion. Always has a visible play/pause control.
 */
export default function Reel({ src, poster, caption }: { src: string; poster: string; caption: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.4 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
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

  return (
    <figure className="reel">
      <div className="reel__frame">
        <video
          ref={ref}
          src={src}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label={caption}
        />
        <button type="button" className="reel__btn" onClick={toggle}>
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
