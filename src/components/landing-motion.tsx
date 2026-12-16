"use client";

import { useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import {
  AnimatePresence,
  domAnimation,
  LazyMotion,
  MotionConfig,
  useInView,
  useMotionValueEvent,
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

const sceneEase = [0.22, 1, 0.36, 1] as const;

const pinQuery =
  "(min-height: 540px) and (prefers-reduced-motion: no-preference)";
const canPin = () => window.matchMedia(pinQuery).matches;
const staticJourney = () => false;

function subscribeToPinPreference(onChange: () => void) {
  const media = window.matchMedia(pinQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

type JourneyStep = {
  icon: ReactNode;
  title: string;
  description: string;
};

function JourneyStepContent({ icon, title, description }: JourneyStep) {
  return (
    <>
      <div className="landing-step-mark" aria-hidden="true">
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
    </>
  );
}

export function LandingJourney({ steps }: { steps: JourneyStep[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const pinned = useSyncExternalStore(
    subscribeToPinPreference,
    canPin,
    staticJourney,
  );
  const entered = useInView(stageRef, { once: true, amount: 0.94 });
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
    trackContentSize: true,
  });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const next = Math.max(
      0,
      Math.min(steps.length - 1, Math.floor(progress * steps.length)),
    );
    if (active !== next) setActive(next);
  });
  const step = steps[active];

  return (
    <section
      ref={sectionRef}
      className="shell landing-guide"
      aria-labelledby="landing-guide-title"
      data-pinned={pinned || undefined}
    >
      <div className="landing-guide-stage" ref={stageRef}>
        <h2 id="landing-guide-title">From question to conversation.</h2>
        {/* Keep the complete ordered walkthrough available to assistive technology. */}
        <ol className="landing-steps" role="list">
          {steps.map((item) => (
            <li className="landing-step" key={item.title}>
              <JourneyStepContent {...item} />
            </li>
          ))}
        </ol>
        {pinned && (
          <>
            <div className="landing-step-screen" aria-hidden="true">
              <AnimatePresence initial={false} mode="wait">
                {entered && (
                  <m.div
                    className="landing-step landing-step-current"
                    key={step.title}
                    initial={{ opacity: 0, y: 34, scale: 0.91 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{
                      opacity: 0,
                      y: -16,
                      scale: 0.98,
                      transition: { duration: 0.16, ease: "easeIn" },
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 235,
                      damping: 23,
                      opacity: { duration: 0.24, ease: "easeOut" },
                    }}
                  >
                    <JourneyStepContent {...step} />
                  </m.div>
                )}
              </AnimatePresence>
            </div>
            <div className="landing-step-position" aria-hidden="true">
              {steps.map((item, index) => (
                <span
                  key={item.title}
                  data-current={index === active || undefined}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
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
