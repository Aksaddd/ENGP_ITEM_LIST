"use client";

import { useRef, useEffect, useState } from "react";

/**
 * Built-in hero video, used when no video is configured in Site Settings or
 * when the configured one fails to load. This is the original hero video the
 * site launched with.
 */
export const DEFAULT_HERO_VIDEO =
  "https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4";

interface HeroVideoProps {
  videoUrl?: string;
}

export function HeroVideo({ videoUrl }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const preferred = videoUrl?.trim() || DEFAULT_HERO_VIDEO;
  const [src, setSrc] = useState(preferred);
  const [loaded, setLoaded] = useState(false);

  // Reset when the configured URL changes.
  useEffect(() => {
    setSrc(preferred);
  }, [preferred]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    setLoaded(false);

    const handleCanPlay = () => {
      setLoaded(true);
      video.play().catch(() => {
        // Autoplay blocked — the dark hero background still shows.
      });
    };
    // A configured video that can't be played (deleted blob, unsupported
    // codec, bad URL) falls back to the built-in one instead of vanishing.
    const handleError = () => {
      if (src !== DEFAULT_HERO_VIDEO) setSrc(DEFAULT_HERO_VIDEO);
    };

    video.addEventListener("canplay", handleCanPlay);
    video.addEventListener("error", handleError);
    video.load();

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
      video.removeEventListener("error", handleError);
    };
  }, [src]);

  return (
    <div className="hero-video-wrap">
      {/* src is set directly (no <source type>) so the browser detects the
          real container — uploads may be MP4 or WebM. */}
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        autoPlay
        playsInline
        preload="auto"
        aria-hidden="true"
        className={`transition-opacity duration-1000 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
