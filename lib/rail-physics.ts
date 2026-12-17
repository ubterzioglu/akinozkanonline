export type RailMode = "rest" | "flow" | "drag" | "settle";

export interface RailMotion {
  readonly mode: RailMode;
  readonly position: number;
  readonly velocity: number;
  readonly target: number;
  readonly stiffness: number;
}

const PEAK_FLOW_SPEED = 2;
const MAX_FLING_SPEED = 14;
const MIN_FLICK_SPEED = 0.45;
const FLING_STIFFNESS = 2.2;
const GLIDE_STIFFNESS = 4;
const SNAP_STIFFNESS = 7;
const REDUCED_STIFFNESS = 16;
const REST_DISTANCE = 0.001;
const REST_SPEED = 0.01;

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function restAt(position: number): RailMotion {
  return { mode: "rest", position, velocity: 0, target: position, stiffness: SNAP_STIFFNESS };
}

export function wrapOffset(offset: number, count: number): number {
  const half = count / 2;
  return ((((offset + half) % count) + count) % count) - half;
}

export function wrapIndex(position: number, count: number): number {
  return ((Math.round(position) % count) + count) % count;
}

export function flowSpeed(position: number, dwellSeconds: number): number {
  const floor = (1 / (dwellSeconds * PEAK_FLOW_SPEED)) ** 2;
  const wave = Math.sin(Math.PI * position) ** 2;
  return PEAK_FLOW_SPEED * (floor + (1 - floor) * wave);
}

export function flowStep(motion: RailMotion, dwellSeconds: number, elapsed: number): RailMotion {
  const velocity = flowSpeed(motion.position, dwellSeconds);
  return { ...motion, mode: "flow", velocity, position: motion.position + velocity * elapsed };
}

export function dragTo(position: number, velocity: number): RailMotion {
  return { mode: "drag", position, velocity, target: position, stiffness: SNAP_STIFFNESS };
}

export function settleAt(motion: RailMotion, target: number, reduceMotion: boolean): RailMotion {
  const isShort = Math.abs(target - motion.position) <= 0.6;
  const stiffness = isShort ? SNAP_STIFFNESS : GLIDE_STIFFNESS;
  return { ...motion, mode: "settle", target, stiffness: reduceMotion ? REDUCED_STIFFNESS : stiffness };
}

export function releaseDrag(motion: RailMotion, velocity: number, reduceMotion: boolean): RailMotion {
  const { position } = motion;
  const speed = clamp(velocity, -MAX_FLING_SPEED, MAX_FLING_SPEED);
  const isFlick = Math.abs(speed) >= MIN_FLICK_SPEED;
  const neighbour = speed > 0 ? Math.floor(position) + 1 : Math.ceil(position) - 1;

  if (!isFlick) {
    return settleAt({ ...motion, velocity: speed }, Math.round(position), reduceMotion);
  }
  if (reduceMotion) {
    return settleAt({ ...motion, velocity: 0 }, neighbour, true);
  }

  const projected = Math.round(position + speed / FLING_STIFFNESS);
  const target = speed > 0 ? Math.max(projected, neighbour) : Math.min(projected, neighbour);
  const isFling = Math.abs(target - position) > 1;
  return {
    mode: "settle",
    position,
    velocity: speed,
    target,
    stiffness: isFling ? FLING_STIFFNESS : GLIDE_STIFFNESS
  };
}

export function settleStep(motion: RailMotion, elapsed: number): RailMotion {
  const { position, velocity, target, stiffness } = motion;
  const distance = position - target;

  if (Math.abs(distance) < REST_DISTANCE && Math.abs(velocity) < REST_SPEED) {
    return restAt(target);
  }

  const momentum = velocity + stiffness * distance;
  const decay = Math.exp(-stiffness * elapsed);
  return {
    ...motion,
    position: target + (distance + momentum * elapsed) * decay,
    velocity: (velocity - stiffness * momentum * elapsed) * decay
  };
}
