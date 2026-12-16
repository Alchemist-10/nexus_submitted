import Image from "next/image";
import Link from "next/link";
import { Compass, MessageSquareText, Video } from "lucide-react";
import {
  LandingHero,
  LandingMotion,
  LandingReveal,
} from "@/components/landing-motion";
import "./community-drafting.css";
import "./landing.css";

const steps = [
  {
    icon: MessageSquareText,
    title: "Share where you’re stuck",
    description:
      "Show what you’ve tried. Add a code snippet, a screenshot, or the exact part of the problem that isn’t clicking.",
  },
  {
    icon: Compass,
    title: "Find the right mentor",
    description:
      "See mentors who know the topic. Browse their expertise, answers, and session ratings before choosing someone.",
  },
  {
    icon: Video,
    title: "Talk it through",
    description:
      "Pick an available time for a one-to-one video call. Your first introduction with each mentor is free.",
  },
];

export default function LandingPage() {
  return (
    <LandingMotion>
      <div className="landing">
        <LandingHero
          preview={
            <>
              <div className="landing-preview-frame">
                <div className="landing-preview-bar" aria-hidden="true">
                  <span>
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>nexus / community</span>
                </div>
                <Image
                  src="/landing/community-preview.webp"
                  width={1440}
                  height={768}
                  alt="Nexus Community in dark mode, showing topic filters, a learning request, and suggested mentors"
                  unoptimized
                  loading="eager"
                />
              </div>
              <figcaption>
                Learning requests and mentor discovery in Nexus.
              </figcaption>
            </>
          }
        >
          <div className="landing-intro">
            <p className="landing-kicker">
              Mentorship for engineering students
            </p>
            <h1>
              Get unstuck.
              <br />
              <em>Think it through.</em>
            </h1>
            <p className="landing-deck">
              Bring the problem you’re stuck on. Find a mentor who can help you
              work through the approach, one conversation at a time.
            </p>
            <div className="landing-actions">
              <Link className="button" href="/community">
                Explore the community
              </Link>
              <Link className="landing-quiet-link" href="/mentors">
                Find a mentor
              </Link>
            </div>
          </div>
        </LandingHero>

        <section
          className="shell landing-guide"
          aria-labelledby="landing-guide-title"
        >
          <h2 id="landing-guide-title">From question to conversation.</h2>
          <ol className="landing-steps">
            {steps.map(({ icon: Icon, title, description }, index) => (
              <LandingReveal as="li" key={title} delay={index * 0.09}>
                <Icon size={25} strokeWidth={1.55} aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </LandingReveal>
            ))}
          </ol>
        </section>

        <section
          className="shell landing-session"
          aria-labelledby="landing-session-title"
        >
          <div className="landing-session-copy">
            <p className="landing-kicker">One-to-one video calls</p>
            <h2 id="landing-session-title">
              Bring your actual problem to the call.
            </h2>
            <p>
              Start with the question you shared. Use the session to trace a
              tricky algorithm, review a project decision, or figure out what to
              try next.
            </p>
            <Link className="landing-quiet-link" href="/mentors">
              Browse mentor profiles
            </Link>
          </div>
          <LandingReveal as="figure" className="landing-ticket">
            <Image
              src="/landing/session-ticket.webp"
              width={1176}
              height={378}
              alt="Sample Nexus meeting ticket with the mentor, local time, duration, and completed-session rating"
              unoptimized
            />
            <figcaption>A completed sample session in Nexus.</figcaption>
          </LandingReveal>
        </section>

        <section
          className="shell landing-next"
          aria-labelledby="landing-next-title"
        >
          <h2 id="landing-next-title">What are you working through?</h2>
          <Link className="button" href="/community">
            Browse learning requests
          </Link>
        </section>
      </div>
    </LandingMotion>
  );
}
