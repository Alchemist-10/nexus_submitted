"use client";
import { useActionState, useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { useAnimate } from "motion/react-mini";
import { ArrowUp } from "lucide-react";
import { setVote } from "@/features/community/actions";
export function VoteButton({
  postId,
  targetId,
  kind,
  voted,
  count,
  showLabel = false,
  targetTitle,
}: {
  postId: string;
  targetId: string;
  kind: "post" | "answer";
  voted: boolean;
  count: number;
  showLabel?: boolean;
  targetTitle?: string;
}) {
  const [state, action, pending] = useActionState(setVote, {});
  const [icon, animate] = useAnimate<HTMLSpanElement>();
  const previousVote = useRef(voted);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const added = voted && !previousVote.current;
    previousVote.current = voted;
    if (!added || reduceMotion || !icon.current) return;

    const pulse = animate(
      icon.current,
      {
        transform: [
          "translateY(0) scale(1)",
          "translateY(-3px) scale(1.22)",
          "translateY(0) scale(1)",
        ],
      },
      { duration: 0.32, ease: "easeOut" },
    );
    return () => pulse.cancel();
  }, [animate, icon, reduceMotion, voted]);

  return (
    <form action={action} className="vote-form">
      <input type="hidden" name="postId" value={postId} />
      <input type="hidden" name="targetId" value={targetId} />
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="active" value={String(!voted)} />
      <button
        disabled={pending}
        className={`vote-button ${voted ? "is-voted" : ""}`}
        aria-pressed={voted}
        aria-label={`${voted ? "Remove upvote from" : "Upvote"} ${kind}${targetTitle ? `: ${targetTitle}` : ""}`}
      >
        <span className="vote-icon" aria-hidden="true" ref={icon}>
          <ArrowUp size={17} />
        </span>
        <span>{count}</span>
        {showLabel && (
          <span className="stat-label">
            {count === 1 ? "upvote" : "upvotes"}
          </span>
        )}
      </button>
      {state.error && (
        <span className="vote-error" role="alert">
          {state.error}
        </span>
      )}
    </form>
  );
}
