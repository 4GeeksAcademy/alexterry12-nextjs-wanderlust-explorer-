"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type HeroClip = { src: string; poster: string };
type HeroVideoProps = { clips: HeroClip[] };

const FADE_MS = 2500;
const FADE_LEAD_S = 2.5; // start the crossfade this many seconds BEFORE the clip ends
const DRIFT_SCALE = 1.06;
const SAFETY_MS = 14000;
const PLAYBACK_RATE = 0.75; // 1 = normal, lower = slower
const HERO_CLIP_ORDER = [
  "/videos/hero-maldives.mp4",
  "/videos/hero-santorini.mp4",
  "/videos/hero-tuscany.mp4",
  "/videos/hero-beach.mp4",
  "/videos/hero-amalfi.mp4",
  "/videos/hero-bali.mp4",
] as const;

type LayerName = "a" | "b";

export default function HeroVideo({ clips }: HeroVideoProps) {
  const prefersReducedMotion = useReducedMotion();

  const orderedSrcs = useMemo(() => {
    const known = new Set(clips.map((c) => c.src));
    const ordered = HERO_CLIP_ORDER.filter((src) => known.has(src));
    return ordered.length > 0 ? ordered : clips.map((c) => c.src);
  }, [clips]);

  const clipCount = orderedSrcs.length;

  const [layerAIndex, setLayerAIndex] = useState(0);
  const [layerBIndex, setLayerBIndex] = useState(clipCount > 1 ? 1 : 0);
  const [visibleLayer, setVisibleLayer] = useState<LayerName>("a");
  const [driftAKey, setDriftAKey] = useState(0);
  const [driftBKey, setDriftBKey] = useState(0);

  const videoARef = useRef<HTMLVideoElement | null>(null);
  const videoBRef = useRef<HTMLVideoElement | null>(null);
  const transitioningRef = useRef(false);
  const safetyRef = useRef<number | null>(null);

  const activeIndex = visibleLayer === "a" ? layerAIndex : layerBIndex;

  const clearSafety = () => {
    if (safetyRef.current !== null) {
      window.clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }
  };

  const advance = useCallback(
    (targetIndex?: number) => {
      if (prefersReducedMotion || clipCount < 2) return;
      if (transitioningRef.current) return;
      transitioningRef.current = true;
      clearSafety();

      const currentLayer = visibleLayer;
      const incomingLayer: LayerName = currentLayer === "a" ? "b" : "a";
      const currentIndex = currentLayer === "a" ? layerAIndex : layerBIndex;
      const nextIndex = targetIndex ?? (currentIndex + 1) % clipCount;

      if (incomingLayer === "a") {
        setLayerAIndex(nextIndex);
        setDriftAKey((k) => k + 1);
      } else {
        setLayerBIndex(nextIndex);
        setDriftBKey((k) => k + 1);
      }

      window.setTimeout(() => {
        const v = incomingLayer === "a" ? videoARef.current : videoBRef.current;
        if (v) {
          v.currentTime = 0;
          v.play().catch(() => {});
        }
        // begin crossfade immediately — the OLD clip is still playing underneath
        setVisibleLayer(incomingLayer);

        window.setTimeout(() => {
          const followIndex = (nextIndex + 1) % clipCount;
          if (incomingLayer === "a") setLayerBIndex(followIndex);
          else setLayerAIndex(followIndex);
          transitioningRef.current = false;
        }, FADE_MS);
      }, 60);
    },
    [prefersReducedMotion, clipCount, visibleLayer, layerAIndex, layerBIndex]
  );

  // start the fade BEFORE the clip ends, not after
  const handleTimeUpdate = (layer: LayerName) => {
    if (layer !== visibleLayer) return;
    if (transitioningRef.current) return;
    const v = layer === "a" ? videoARef.current : videoBRef.current;
    if (!v || !v.duration || Number.isNaN(v.duration)) return;
    const remaining = v.duration - v.currentTime;
    const lead = v.duration > FADE_LEAD_S + 0.5 ? FADE_LEAD_S : v.duration / 2;
    if (remaining <= lead) {
      advance();
    }
  };

  const selectClip = (index: number) => {
    if (clipCount === 0 || index === activeIndex) return;
    if (prefersReducedMotion || clipCount < 2) {
      setVisibleLayer("a");
      setLayerAIndex(index);
      return;
    }
    advance(index);
  };

  useEffect(() => {
    if (videoARef.current) videoARef.current.playbackRate = PLAYBACK_RATE;
    if (videoBRef.current) videoBRef.current.playbackRate = PLAYBACK_RATE;
    const v = videoARef.current;
    if (v) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || clipCount < 2) return;
    clearSafety();
    safetyRef.current = window.setTimeout(() => {
      advance();
    }, SAFETY_MS);
    return clearSafety;
  }, [activeIndex, prefersReducedMotion, clipCount, advance]);

  if (clipCount === 0) return null;

  const slotASrc = orderedSrcs[layerAIndex] ?? orderedSrcs[0];
  const slotBSrc = orderedSrcs[layerBIndex] ?? orderedSrcs[0];
  const staticSrc = orderedSrcs[activeIndex] ?? orderedSrcs[0];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black text-white">
      <div className="absolute inset-0 bg-black">
        {prefersReducedMotion ? (
          <video
            src={staticSrc}
            muted
            playsInline
            autoPlay
            loop
            className="h-full w-full object-cover"
          />
        ) : (
          <>
            <motion.div
              className="absolute inset-0"
              animate={{ opacity: visibleLayer === "a" ? 1 : 0 }}
              transition={{ duration: FADE_MS / 1000, ease: "easeInOut" }}
            >
              <motion.div
                key={`a-${layerAIndex}-${driftAKey}`}
                initial={{ scale: 1 }}
                animate={{ scale: DRIFT_SCALE }}
                transition={{ duration: 9, ease: "easeInOut" }}
                className="h-full w-full"
              >
                <video
                  ref={videoARef}
                  src={slotASrc}
                  muted
                  playsInline
                  autoPlay
                  preload="auto"
                  onTimeUpdate={() => handleTimeUpdate("a")}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </motion.div>
            <motion.div
              className="absolute inset-0"
              animate={{ opacity: visibleLayer === "b" ? 1 : 0 }}
              transition={{ duration: FADE_MS / 1000, ease: "easeInOut" }}
            >
              <motion.div
                key={`b-${layerBIndex}-${driftBKey}`}
                initial={{ scale: 1 }}
                animate={{ scale: DRIFT_SCALE }}
                transition={{ duration: 9, ease: "easeInOut" }}
                className="h-full w-full"
              >
                <video
                  ref={videoBRef}
                  src={slotBSrc}
                  muted
                  playsInline
                  preload="auto"
                  onTimeUpdate={() => handleTimeUpdate("b")}
                  className="h-full w-full object-cover"
                />
              </motion.div>
            </motion.div>
          </>
        )}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-black/40 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/5" />

      <motion.div
        className="relative z-10 flex h-full items-end"
        initial="hidden"
        animate="show"
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: prefersReducedMotion ? 0 : 0.14 } },
        }}
      >
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 pb-16 sm:px-10 lg:px-12 lg:pb-20">
          <motion.h1
            variants={{ hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 28 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-7xl"
          >
            Discover experiences worth traveling for
          </motion.h1>
          <motion.p
            variants={{ hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.72, ease: "easeOut" }}
            className="max-w-2xl text-base leading-7 text-white/80 sm:text-lg"
          >
            Curated trips around the world for travelers looking for places with texture, atmosphere, and a reason to stay longer.
          </motion.p>
          <motion.div
            variants={{ hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 18 }, show: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex flex-wrap items-center gap-4"
          >
            <Link
              href="/experiences"
              className="inline-flex min-h-12 items-center rounded-full bg-black/40 px-6 py-3 text-sm font-medium text-white shadow-lg ring-1 ring-white/25 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-black/55 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              Explore experiences
            </Link>
            <div className="flex items-center gap-3">
              {orderedSrcs.map((src, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Show travel clip ${index + 1}`}
                    aria-pressed={isActive}
                    onClick={() => selectClip(index)}
                    className={`h-3 rounded-full ring-1 transition-all duration-300 ${
                      isActive
                        ? "w-12 bg-white ring-white/40"
                        : "w-3 bg-white/50 ring-black/10 hover:bg-white/70"
                    }`}
                  />
                );
              })}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}