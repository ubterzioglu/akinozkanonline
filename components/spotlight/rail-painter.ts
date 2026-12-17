import { clamp, wrapOffset, type RailMotion } from "@/lib/rail-physics";

const RAIL_GAP = 28;
const LIGHT_REACH = 0.8;
const TURN_DEGREES = 13;
const LEAN_DEGREES = 0.8;
const MAX_LEAN_DEGREES = 8;
const REST_SCALE_LOSS = 0.08;

interface RailSlide {
  item: HTMLElement;
  card: HTMLElement | null;
  glows: HTMLElement[];
}

export interface RailPainter {
  measure: () => void;
  stepWidth: () => number;
  paint: (motion: RailMotion) => void;
}

function readSlides(stage: HTMLElement): RailSlide[] {
  return Array.from(stage.querySelectorAll<HTMLElement>("[data-rail-item]"), (item) => ({
    item,
    card: item.querySelector<HTMLElement>("[data-rail-card]"),
    glows: Array.from(item.querySelectorAll<HTMLElement>("[data-rail-glow]"))
  }));
}

function smoothLight(distance: number): number {
  const raw = clamp(1 - distance / LIGHT_REACH, 0, 1);
  return raw * raw * (3 - 2 * raw);
}

export function createRailPainter(stage: HTMLElement, sideLight: number): RailPainter {
  const slides = readSlides(stage);
  const beams = Array.from(stage.querySelectorAll<HTMLElement>("[data-rail-beam]"));
  const count = slides.length;
  let step = 1;

  return {
    measure: () => {
      step = Math.max(1, (slides[0]?.item.offsetWidth ?? 0) + RAIL_GAP);
    },
    stepWidth: () => step,
    paint: ({ position, velocity }) => {
      const lean = clamp(velocity * -LEAN_DEGREES, -MAX_LEAN_DEGREES, MAX_LEAN_DEGREES);

      slides.forEach(({ item, card, glows }, index) => {
        const offset = wrapOffset(index - position, count);
        const distance = Math.abs(offset);
        const light = smoothLight(distance);
        const seam = clamp((count / 2 - distance) * 4, 0, 1);
        const turn = clamp(offset, -1.5, 1.5) * -TURN_DEGREES;
        const scale = 1 - Math.min(distance, 1) * REST_SCALE_LOSS;

        item.style.transform = `translate3d(${offset * step}px, 0, 0)`;
        item.style.opacity = String((sideLight + (1 - sideLight) * light) * seam);
        item.style.zIndex = String(Math.round(20 - distance * 2));
        glows.forEach((glow) => {
          glow.style.opacity = String(light);
        });
        if (card) {
          card.style.transform = `perspective(1400px) rotateY(${turn}deg) scale(${scale}) skewX(${lean}deg)`;
        }
      });

      const landed = smoothLight(Math.abs(wrapOffset(position, 1)));
      beams.forEach((beam) => {
        beam.style.opacity = String(0.4 + 0.6 * landed);
      });
    }
  };
}
