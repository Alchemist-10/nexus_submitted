import Image from "next/image";
import Link from "next/link";
import { Compass, MessageSquareText, Video } from "lucide-react";
import {
  LandingHero,
  LandingJourney,
  LandingMotion,
  LandingTicket,
} from "@/components/landing-motion";
import { StudioIllustration } from "@/components/studio-illustration";
import "./community-drafting.css";
import "./landing.css";

// Fixed avatar variants preserve the artwork's two illustrated portraits.
const studioPeople = [
  { id: "illustration-student", name: "Student", variant: 19104 },
  { id: "illustration-mentor", name: "Mentor", variant: 4365 },
];

const steps = [
  {
    icon: <MessageSquareText size={40} strokeWidth={1.35} />,
    title: "Share where you’re stuck",
    description:
      "Show what you’ve tried. Add a code snippet, a screenshot, or the exact part of the problem that isn’t clicking.",
  },
  {
    icon: <Compass size={40} strokeWidth={1.35} />,
    title: "Find the right mentor",
    description:
      "See mentors who know the topic. Browse their expertise, answers, and session ratings before choosing someone.",
  },
  {
    icon: <Video size={40} strokeWidth={1.35} />,
    title: "Talk it through",
    description:
      "Pick an available time for a one-to-one video call. Your first introduction with each mentor is free.",
  },
];

export default function LandingPage() {
  return (
    <LandingMotion>
      <div className="landing">
        <LandingHero preview={<StudioIllustration people={studioPeople} />}>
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

        <LandingJourney steps={steps} />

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
          <LandingTicket>
            <Image
              src="/landing/session-ticket.webp"
              width={1176}
              height={378}
              alt="Sample Nexus meeting ticket with the mentor, local time, duration, and completed-session rating"
              unoptimized
            />
            <figcaption>A completed sample session in Nexus.</figcaption>
          </LandingTicket>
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
