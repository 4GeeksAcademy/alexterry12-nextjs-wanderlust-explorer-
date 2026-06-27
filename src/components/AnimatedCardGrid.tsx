"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import ExperienceCard from "@/components/ExperienceCard";
import type { ExperienceWithMedia } from "@/lib/experience-media";

type AnimatedCardGridProps = {
  experiences: ExperienceWithMedia[];
  className?: string;
};

const GRID_CLASSES =
  "grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4";

export default function AnimatedCardGrid({
  experiences,
  className,
}: AnimatedCardGridProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      layout={!prefersReducedMotion}
      className={className ? `${GRID_CLASSES} ${className}` : GRID_CLASSES}
    >
      <AnimatePresence mode="popLayout">
        {experiences.map((experience) => (
          <motion.div
            key={experience.id}
            layout={!prefersReducedMotion}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <ExperienceCard experience={experience} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.section>
  );
}
