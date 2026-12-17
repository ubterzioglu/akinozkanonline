"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type RefObject } from "react";

import { createRailPainter, type RailPainter } from "@/components/spotlight/rail-painter";
import {
  dragTo,
  flowStep,
  releaseDrag,
  restAt,
  settleAt,
  settleStep,
  wrapIndex,
  wrapOffset,
  type RailMotion
} from "@/lib/rail-physics";

const DRAG_THRESHOLD = 6;
const SAMPLE_WINDOW_MS = 90;
const MAX_FRAME_SECONDS = 0.05;
const ENTRY_HOLD_MS = 1200;
const ENTRY_AREA_MARGIN = "0px 0px -45% 0px";
const READING_HOLD_MS = 6000;
const IN_LIGHT_DISTANCE = 0.14;

interface PointerSample {
  x: number;
  time: number;
}

interface Grab {
  pointerId: number;
  startX: number;
  startPosition: number;
  isDragging: boolean;
  tappedIndex: number | null;
  samples: readonly PointerSample[];
}

interface SpotlightRailOptions {
  count: number;
  dwellSeconds: number;
  sideLight: number;
}

type MotionListener = (motion: RailMotion) => void;

export interface SpotlightRail {
  regionRef: RefObject<HTMLDivElement | null>;
  stageRef: RefObject<HTMLDivElement | null>;
  activeIndex: number;
  canMove: boolean;
  isPaused: boolean;
  togglePause: () => void;
  goTo: (index: number) => void;
  move: (direction: 1 | -1) => void;
  subscribe: (listener: MotionListener) => () => void;
  onPointerDown: (event: PointerEvent<HTMLDivElement>) => void;
  onPointerMove: (event: PointerEvent<HTMLDivElement>) => void;
  onPointerUp: (event: PointerEvent<HTMLDivElement>) => void;
  onPointerCancel: (event: PointerEvent<HTMLDivElement>) => void;
  onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
}

export function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function readItemIndex(target: EventTarget): number | null {
  const item = target instanceof Element ? target.closest<HTMLElement>("[data-rail-item]") : null;
  const index = Number(item?.dataset.railItem ?? Number.NaN);
  return Number.isInteger(index) ? index : null;
}

function readSpeed(samples: readonly PointerSample[], now: number): number {
  const recent = samples.filter((sample) => now - sample.time <= SAMPLE_WINDOW_MS);
  const first = recent[0];
  const last = recent[recent.length - 1];
  const elapsed = first && last ? (last.time - first.time) / 1000 : 0;
  return elapsed > 0.005 ? (last.x - first.x) / elapsed : 0;
}

export function useSpotlightRail({ count, dwellSeconds, sideLight }: SpotlightRailOptions): SpotlightRail {
  const regionRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const painterRef = useRef<RailPainter | null>(null);
  const motionRef = useRef<RailMotion>(restAt(0));
  const listenersRef = useRef<ReadonlySet<MotionListener>>(new Set());
  const grabRef = useRef<Grab | null>(null);
  const holdUntilRef = useRef(0);
  const isPausedRef = useRef(false);
  const wakeRef = useRef<() => void>(() => undefined);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const setPaused = useCallback((next: boolean) => {
    isPausedRef.current = next;
    setIsPaused(next);
    wakeRef.current();
  }, []);

  const apply = useCallback((motion: RailMotion) => {
    motionRef.current = motion;
    wakeRef.current();
  }, []);

  const subscribe = useCallback((listener: MotionListener) => {
    listenersRef.current = new Set([...listenersRef.current, listener]);
    listener(motionRef.current);
    return () => {
      listenersRef.current = new Set([...listenersRef.current].filter((item) => item !== listener));
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || count === 0) {
      return;
    }

    const painter = createRailPainter(stage, sideLight);
    painterRef.current = painter;
    let frameId = 0;
    let lastTime = 0;
    let isVisible = false;
    let hasEntered = false;

    const render = () => {
      painter.paint(motionRef.current);
      listenersRef.current.forEach((listener) => listener(motionRef.current));
      setActiveIndex(wrapIndex(motionRef.current.position, count));
    };

    const advance = (motion: RailMotion, elapsed: number, now: number): RailMotion => {
      if (motion.mode === "drag") {
        return motion;
      }
      if (motion.mode === "settle") {
        return settleStep(motion, elapsed);
      }
      const mustHold = !hasEntered || isPausedRef.current || now < holdUntilRef.current || count < 2;
      const nearest = Math.round(motion.position);
      if (!mustHold) {
        return flowStep(motion, dwellSeconds, elapsed);
      }
      if (motion.mode === "rest") {
        return motion;
      }
      const isInLight = Math.abs(motion.position - nearest) < IN_LIGHT_DISTANCE;
      return isInLight || isPausedRef.current
        ? settleAt(motion, nearest, prefersReducedMotion())
        : flowStep(motion, dwellSeconds, elapsed);
    };

    const tick = (now: number) => {
      const elapsed = lastTime === 0 ? 0 : Math.min(MAX_FRAME_SECONDS, (now - lastTime) / 1000);
      lastTime = now;
      motionRef.current = advance(motionRef.current, elapsed, now);
      render();

      const isAsleep = motionRef.current.mode === "rest" && (isPausedRef.current || count < 2);
      frameId = isVisible && !isAsleep ? window.requestAnimationFrame(tick) : 0;
      if (frameId === 0) {
        lastTime = 0;
      }
    };

    const wake = () => {
      if (frameId === 0 && isVisible) {
        frameId = window.requestAnimationFrame(tick);
      }
    };
    wakeRef.current = wake;

    const resizeObserver = new ResizeObserver(() => {
      painter.measure();
      painter.paint(motionRef.current);
    });
    resizeObserver.observe(stage);

    const entryObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          hasEntered = true;
          holdUntilRef.current = Math.max(holdUntilRef.current, performance.now() + ENTRY_HOLD_MS);
          entryObserver.disconnect();
        }
      },
      { rootMargin: ENTRY_AREA_MARGIN }
    );
    entryObserver.observe(stage);

    const visibilityObserver = new IntersectionObserver((entries) => {
      isVisible = entries[entries.length - 1]?.isIntersecting ?? false;
      wake();
    });
    visibilityObserver.observe(regionRef.current ?? stage);

    if (prefersReducedMotion()) {
      setPaused(true);
    }
    painter.measure();
    painter.paint(motionRef.current);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      entryObserver.disconnect();
      visibilityObserver.disconnect();
      wakeRef.current = () => undefined;
      painterRef.current = null;
    };
  }, [count, dwellSeconds, sideLight, setPaused]);

  const holdForReading = useCallback(() => {
    holdUntilRef.current = performance.now() + READING_HOLD_MS;
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const motion = motionRef.current;
      const target = Math.round(motion.position + wrapOffset(index - motion.position, count));
      holdForReading();
      apply(settleAt(motion, target, prefersReducedMotion()));
    },
    [apply, count, holdForReading]
  );

  const move = useCallback(
    (direction: 1 | -1) => {
      const motion = motionRef.current;
      const origin = motion.mode === "settle" ? motion.target : Math.round(motion.position);
      holdForReading();
      apply(settleAt(motion, origin + direction, prefersReducedMotion()));
    },
    [apply, holdForReading]
  );

  const release = (event: PointerEvent<HTMLDivElement>, isCancelled: boolean) => {
    const grab = grabRef.current;
    if (!grab || grab.pointerId !== event.pointerId) {
      return;
    }
    grabRef.current = null;
    holdForReading();

    if (!isCancelled && !grab.isDragging && grab.tappedIndex !== null) {
      goTo(grab.tappedIndex);
      return;
    }

    const step = painterRef.current?.stepWidth() ?? 1;
    const speed = isCancelled ? 0 : -readSpeed(grab.samples, event.timeStamp) / step;
    apply(releaseDrag(motionRef.current, speed, prefersReducedMotion()));
  };

  return {
    regionRef,
    stageRef,
    activeIndex,
    canMove: count > 1,
    isPaused,
    togglePause: () => setPaused(!isPausedRef.current),
    goTo,
    move,
    subscribe,
    onPointerDown: (event) => {
      if (count < 2 || !event.isPrimary || event.button !== 0) {
        return;
      }
      const { position } = motionRef.current;
      event.currentTarget.setPointerCapture(event.pointerId);
      grabRef.current = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startPosition: position,
        isDragging: false,
        tappedIndex: readItemIndex(event.target),
        samples: [{ x: event.clientX, time: event.timeStamp }]
      };
      apply(dragTo(position, 0));
    },
    onPointerMove: (event) => {
      holdForReading();
      const grab = grabRef.current;
      if (!grab || grab.pointerId !== event.pointerId) {
        return;
      }
      if (event.pointerType === "mouse" && event.buttons === 0) {
        release(event, true);
        return;
      }
      const isDragging = grab.isDragging || Math.abs(event.clientX - grab.startX) >= DRAG_THRESHOLD;
      const recent = grab.samples.filter((sample) => event.timeStamp - sample.time <= SAMPLE_WINDOW_MS);
      const samples = [...recent, { x: event.clientX, time: event.timeStamp }];
      grabRef.current = { ...grab, isDragging, samples };
      if (isDragging) {
        const step = painterRef.current?.stepWidth() ?? 1;
        const position = grab.startPosition - (event.clientX - grab.startX) / step;
        apply(dragTo(position, -readSpeed(samples, event.timeStamp) / step));
      }
    },
    onPointerUp: (event) => release(event, false),
    onPointerCancel: (event) => release(event, true),
    onKeyDown: (event) => {
      const hasModifier = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
      if (count < 2 || hasModifier || (event.key !== "ArrowLeft" && event.key !== "ArrowRight")) {
        return;
      }
      event.preventDefault();
      move(event.key === "ArrowRight" ? 1 : -1);
    }
  };
}
