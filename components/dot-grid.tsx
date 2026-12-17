"use client";

import { useEffect, useRef } from "react";

const SPACING = 30;
const REACH = 190;
const DOT_SIZE = 1.5;
const DOT_ALPHA = 0.15;
const SWELL_RADIUS = 3;
const SWELL_ALPHA = 0.42;
const SWELL_PUSH = 20;
const FOLLOW_RATE = 13;
const DOT_COLOR = "245, 245, 244";

interface Swell {
  x: number;
  y: number;
  strength: number;
}

function ease(from: number, to: number, elapsed: number): number {
  return from + (to - from) * (1 - Math.exp(-FOLLOW_RATE * elapsed));
}

function drawDot(context: CanvasRenderingContext2D, x: number, y: number, swell: Swell): void {
  const dx = x - swell.x;
  const dy = y - swell.y;
  const distance = Math.hypot(dx, dy);

  if (swell.strength < 0.005 || distance >= REACH) {
    context.fillStyle = `rgba(${DOT_COLOR}, ${DOT_ALPHA})`;
    context.fillRect(x - DOT_SIZE / 2, y - DOT_SIZE / 2, DOT_SIZE, DOT_SIZE);
    return;
  }

  const height = ((1 + Math.cos((Math.PI * distance) / REACH)) / 2) * swell.strength;
  const push = distance > 0 ? (SWELL_PUSH * Math.sin((Math.PI * distance) / REACH) * swell.strength) / distance : 0;
  context.fillStyle = `rgba(${DOT_COLOR}, ${DOT_ALPHA + (SWELL_ALPHA - DOT_ALPHA) * height})`;
  context.beginPath();
  context.arc(x + dx * push, y + dy * push, DOT_SIZE / 2 + SWELL_RADIUS * height, 0, Math.PI * 2);
  context.fill();
}

export function DotGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      return;
    }

    const isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastTime = 0;
    let swell: Swell = { x: 0, y: 0, strength: 0 };
    let goal: Swell = swell;

    const draw = () => {
      context.clearRect(0, 0, width, height);
      for (let y = SPACING / 2; y < height; y += SPACING) {
        for (let x = SPACING / 2; x < width; x += SPACING) {
          drawDot(context, x, y, swell);
        }
      }
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const isUnchanged =
        canvas.clientWidth === width &&
        canvas.clientHeight === height &&
        canvas.width === Math.round(width * ratio);
      if (isUnchanged) {
        return;
      }
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    const tick = (now: number) => {
      const elapsed = lastTime === 0 ? 1 / 60 : Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      swell = {
        x: ease(swell.x, goal.x, elapsed),
        y: ease(swell.y, goal.y, elapsed),
        strength: ease(swell.strength, goal.strength, elapsed * 0.6)
      };
      const isSettled =
        Math.hypot(swell.x - goal.x, swell.y - goal.y) < 0.2 && Math.abs(swell.strength - goal.strength) < 0.004;
      if (isSettled) {
        swell = goal;
      }
      draw();
      frameId = isSettled ? 0 : window.requestAnimationFrame(tick);
      if (isSettled) {
        lastTime = 0;
      }
    };

    const aim = (next: Swell) => {
      goal = next;
      if (frameId === 0) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (swell.strength < 0.02) {
        swell = { x: event.clientX, y: event.clientY, strength: swell.strength };
      }
      aim({ x: event.clientX, y: event.clientY, strength: 1 });
    };
    const flatten = () => aim({ ...goal, strength: 0 });
    const onPointerEnd = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") {
        flatten();
      }
    };

    resize();
    window.addEventListener("resize", resize);
    if (!isStill) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerup", onPointerEnd, { passive: true });
      window.addEventListener("pointercancel", onPointerEnd, { passive: true });
      document.documentElement.addEventListener("pointerleave", flatten);
    }

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerEnd);
      window.removeEventListener("pointercancel", onPointerEnd);
      document.documentElement.removeEventListener("pointerleave", flatten);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="dot-grid pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh w-full print:hidden"
    />
  );
}
