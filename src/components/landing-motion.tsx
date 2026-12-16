"use client";

import type { ReactNode } from "react";
import {
  domAnimation,
  LazyMotion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import * as m from "motion/react-m";
import { CursorDrafting } from "@/components/cursor-drafting";

export function LandingMotion({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

export function LandingHero({
  children,
  preview,
}: {
  children: ReactNode;
  preview: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const previewOffset = useTransform(scrollY, [0, 580], [0, 68]);
  const previewAngle = useTransform(scrollY, [0, 580], [0, -1.7]);

  return (
    <>
      <m.div
        aria-hidden="true"
        className="landing-scroll-progress"
        style={{ scaleX: scrollYProgress }}
      />
      <section className="landing-hero drafting-region">
        <CursorDrafting variant="hero" />
        <div className="shell landing-hero-inner">
          {children}
          <m.figure
            className="landing-preview"
            style={
              reduceMotion
                ? undefined
                : { y: previewOffset, rotate: previewAngle }
            }
          >
            {preview}
          </m.figure>
        </div>
      </section>
    </>
  );
}

export function LandingReveal({
  as,
  delay = 0,
  className,
  children,
}: {
  as: "li" | "figure";
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const reduceMotion = useReducedMotion();
  const Item = as === "li" ? m.li : m.figure;

  return (
    <Item
      className={className ? `landing-reveal ${className}` : "landing-reveal"}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0.84,
              x: as === "figure" ? 18 : 0,
              y: as === "li" ? 20 : 0,
            }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.46, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Item>
  );
}
