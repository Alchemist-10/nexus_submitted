"use client";

import {
  LazyMotion,
  MotionConfig,
  domMax,
  useReducedMotion,
} from "motion/react";
import * as m from "motion/react-m";
import Link from "next/link";

type SortItem = { id: string; label: string; href: string };

export function FeedSortTabs({
  active,
  items,
}: {
  active: string;
  items: SortItem[];
}) {
  const reduceMotion = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>
        <nav className="feed-tabs" aria-label="Sort learning requests">
          {items.map(({ id, label, href }) => {
            const selected = id === active;
            return (
              <Link
                aria-current={selected ? "page" : undefined}
                className={selected ? "active" : undefined}
                href={href}
                key={id}
                scroll={false}
              >
                {label}
                {selected && (
                  <m.span
                    aria-hidden="true"
                    className="feed-sort-indicator"
                    layoutId={
                      reduceMotion ? undefined : "community-feed-sort-indicator"
                    }
                    transition={{ type: "spring", stiffness: 410, damping: 37 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </LazyMotion>
    </MotionConfig>
  );
}
