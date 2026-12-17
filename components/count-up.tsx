"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  value: string;
  locale?: "en-US" | "tr-TR";
  durationMs?: number;
  delayMs?: number;
  notBeforeMs?: number;
}

interface ParsedValue {
  prefix: string;
  target: number;
  suffix: string;
}

function parseValue(value: string): ParsedValue | null {
  const match = value.match(/^(\D*)([\d.,]+)(.*)$/);

  if (!match) {
    return null;
  }

  const target = Number(match[2].replace(/[.,]/g, ""));

  if (!Number.isFinite(target)) {
    return null;
  }

  return { prefix: match[1], target, suffix: match[3] };
}

function easeOutQuart(progress: number): number {
  return 1 - Math.pow(1 - progress, 4);
}

export function CountUp({ value, locale = "en-US", durationMs = 1200, delayMs = 0, notBeforeMs = 0 }: Readonly<CountUpProps>) {
  const parsed = parseValue(value);
  const target = parsed?.target ?? null;
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element || target === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let frame = 0;
    let timeout = 0;

    setCurrent(0);

    const run = () => {
      const start = performance.now();

      const tick = (now: number) => {
        const progress = Math.min((now - start) / durationMs, 1);
        setCurrent(Math.round(easeOutQuart(progress) * target));

        if (progress < 1) {
          frame = requestAnimationFrame(tick);
        }
      };

      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          timeout = window.setTimeout(run, Math.max(delayMs, notBeforeMs - performance.now()));
        }
      },
      { threshold: 0.6 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
      cancelAnimationFrame(frame);
    };
  }, [target, durationMs, delayMs, notBeforeMs]);

  if (!parsed) {
    return <>{value}</>;
  }

  const display = current === null ? value : `${parsed.prefix}${new Intl.NumberFormat(locale).format(current)}${parsed.suffix}`;

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{display}</span>
      <span className="sr-only">{value}</span>
    </span>
  );
}
