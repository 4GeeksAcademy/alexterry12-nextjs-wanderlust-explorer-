"use client";

import { useEffect, useRef, useState } from "react";

type AutoVideoProps = {
  src: string;
  poster?: string;
  className?: string;
  eager?: boolean;
};

export default function AutoVideo({
  src,
  poster,
  className,
  eager = false,
}: AutoVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVisible, setIsVisible] = useState(eager);
  const [hasEnteredView, setHasEnteredView] = useState(eager);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (eager) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const frameId = window.requestAnimationFrame(() => {
        setIsVisible(true);
        setHasEnteredView(true);
      });

      return () => {
        window.cancelAnimationFrame(frameId);
      };
    }

    const element = videoRef.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextVisible = entry.isIntersecting;
        setIsVisible(nextVisible);

        if (nextVisible) {
          setHasEnteredView(true);
        }
      },
      {
        rootMargin: "200px 0px",
        threshold: 0.2,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [eager]);

  useEffect(() => {
    const element = videoRef.current;

    if (!element || hasError) {
      return;
    }

    if (!isVisible) {
      element.pause();
      return;
    }

    const playPromise = element.play();

    if (playPromise) {
      playPromise.catch(() => {
        setHasError(true);
      });
    }
  }, [hasError, isVisible, src]);

  if (hasError) {
    return poster ? (
      <div
        aria-hidden="true"
        className={className}
        style={{
          backgroundImage: `url(${poster})`,
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
        }}
      />
    ) : (
      <div aria-hidden="true" className={className} />
    );
  }

  return (
    <video
      ref={videoRef}
      className={className}
      muted
      loop
      playsInline
      autoPlay
      poster={poster}
      preload={eager || hasEnteredView ? "auto" : "metadata"}
      onError={() => setHasError(true)}
    >
      {(eager || hasEnteredView) && <source src={src} type="video/mp4" />}
    </video>
  );
}
