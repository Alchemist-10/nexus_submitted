"use client";

import type { ReactNode } from "react";
import {
  domAnimation,
  LazyMotion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
  type Variants,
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

const scene: Variants = {
  shown: { transition: { staggerChildren: 0.13 } },
};

const sceneEase = [0.22, 1, 0.36, 1] as const;

const stepMark: Variants = {
  ready: { opacity: 0.34, scale: 0.88, y: 14 },
  shown: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.65, ease: sceneEase },
  },
};

const stepRule: Variants = {
  ready: { scaleX: 0 },
  shown: { scaleX: 1, transition: { duration: 0.68, ease: sceneEase } },
};

const stepCopy: Variants = {
  ready: { opacity: 0.9, y: 28 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.64, ease: sceneEase } },
};

export function LandingJourneyStep({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <li className="landing-step">
      <m.div
        className="landing-step-scene"
        variants={scene}
        initial={reduceMotion ? false : "ready"}
        animate={reduceMotion ? "shown" : undefined}
        whileInView="shown"
        viewport={{ once: true, amount: 0.65, margin: "-90px 0px -64px 0px" }}
      >
        <m.div
          className="landing-step-mark"
          aria-hidden="true"
          variants={stepMark}
        >
          {icon}
        </m.div>
        <m.span
          className="landing-step-rule"
          aria-hidden="true"
          variants={stepRule}
        />
        <m.div className="landing-step-copy" variants={stepCopy}>
          <h3>{title}</h3>
          <p>{description}</p>
        </m.div>
      </m.div>
    </li>
  );
}

export function LandingTicket({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <m.figure
      className="landing-reveal landing-ticket"
      initial={reduceMotion ? false : { opacity: 0.84, x: 18 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.28 }}
      transition={{ duration: 0.46, ease: sceneEase }}
    >
      {children}
    </m.figure>
  );
}
