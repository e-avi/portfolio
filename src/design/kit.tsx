import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";

export const AMBER = "#FFB547";
export const COBALT = "#5B8CFF";
export const MUTED = "#8B97AB";
export const INK = "#0C1524";
export const SNOW = "#E8EEF7";
export const PAPER = "#EEF1F5";
export const NIGHT = "#0C1524";
export const LINE_N = "rgba(232,238,247,0.22)"; // hairlines on night
export const LINE_P = "rgba(12,21,36,0.22)"; // hairlines on paper
export const PANEL_N = "#111D31";

export type SceneProps = { p: MotionValue<number>; wide: boolean };

/** JetBrains Mono advance is 0.6em, so text width is known without measuring. */
export const cw = (fs: number) => fs * 0.6;
export const chipW = (text: string, fs: number) =>
  text.length * cw(fs) + fs * 1.3;

export function useMedia(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}
export const useWide = () => useMedia("(min-width: 1024px)");

/** 0 to 1 while p moves through [a, b]. */
export const useSeg = (p: MotionValue<number>, a: number, b: number) =>
  useTransform(p, [a, b], [0, 1]);

/** Opacity that is 0 before a, 1 from a+fade, and (if `out`) back to 0 from out. */
export function useShow(
  p: MotionValue<number>,
  a: number,
  out = 2,
  fade = 0.03,
) {
  return useTransform(
    p,
    out > 1 ? [a, a + fade] : [a, a + fade, out - fade, out],
    out > 1 ? [0, 1] : [0, 1, 1, 0],
  );
}

type Num = number | MotionValue<number>;

export function Chip({
  text,
  x = 0,
  y = 0,
  fs = 14,
  tone = "line",
  dark = true,
  opacity,
  scale,
  width,
}: {
  text: string;
  x?: Num;
  y?: Num;
  fs?: number;
  tone?: "line" | "amber" | "cobalt" | "solid" | "ghost";
  dark?: boolean; // on night ground
  opacity?: Num;
  scale?: Num;
  width?: number;
}) {
  const w = width ?? chipW(text, fs);
  const h = fs * 2;
  const fg = dark ? SNOW : INK;
  const look = {
    line: {
      fill: dark ? PANEL_N : "#FFFFFF",
      stroke: dark ? LINE_N : LINE_P,
      color: fg,
    },
    amber: { fill: AMBER, stroke: AMBER, color: INK },
    cobalt: {
      fill: "rgba(91,140,255,0.16)",
      stroke: COBALT,
      color: dark ? "#BFD0FF" : "#2447B8",
    },
    solid: { fill: fg, stroke: fg, color: dark ? INK : PAPER },
    ghost: { fill: "none", stroke: dark ? LINE_N : LINE_P, color: MUTED },
  }[tone];
  return (
    <motion.g style={{ x, y, opacity, scale }}>
      <rect
        x={-w / 2}
        y={-h / 2}
        width={w}
        height={h}
        rx={fs * 0.4}
        fill={look.fill}
        stroke={look.stroke}
        strokeDasharray={tone === "ghost" ? "4 4" : undefined}
      />
      <text
        className="mono"
        textAnchor="middle"
        dy="0.35em"
        fontSize={fs}
        fontWeight={tone === "amber" || tone === "solid" ? 600 : 500}
        fill={look.color}
      >
        {text}
      </text>
    </motion.g>
  );
}

/** Text that types itself as p moves through [a, b]; optional amber caret. */
export function Typed({
  p,
  a,
  b,
  text,
  x,
  y,
  fs,
  fill,
  caret = false,
  weight = 500,
}: {
  p: MotionValue<number>;
  a: number;
  b: number;
  text: string;
  x: number;
  y: number;
  fs: number;
  fill: string;
  caret?: boolean;
  weight?: number;
}) {
  const n = useTransform(p, [a, b], [0, text.length]);
  const shown = useTransform(n, (v) => text.slice(0, Math.round(v)));
  const cx = useTransform(n, (v) => x + Math.round(v) * cw(fs) + 2);
  const co = useTransform(p, [a - 0.01, a, b + 0.04, b + 0.06], [0, 1, 1, 0]);
  return (
    <>
      <motion.text
        className="mono"
        x={x}
        y={y}
        fontSize={fs}
        fill={fill}
        fontWeight={weight}
        style={{ whiteSpace: "pre" }}
      >
        {shown}
      </motion.text>
      {caret && (
        <motion.rect
          y={y - fs * 0.85}
          width={fs * 0.55}
          height={fs * 1.05}
          fill={AMBER}
          style={{ x: cx, opacity: co }}
        />
      )}
    </>
  );
}

/**
 * Counts up over about two seconds once p passes `at`, and resets if you scroll back.
 * Timed, not scroll-linked: one mouse-wheel notch would otherwise jump the whole count.
 */
export function useCount(
  p: MotionValue<number>,
  at: number,
  to: number,
  suffix = "+",
) {
  const v = useMotionValue(p.get() >= at ? to : 0);
  const goal = useRef(v.get());
  useMotionValueEvent(p, "change", (t) => {
    const next = t >= at ? to : 0;
    if (next === goal.current) return;
    goal.current = next;
    animate(v, next, { duration: next ? 2.2 : 0.4, ease: "easeOut" });
  });
  return useTransform(v, (n) => Math.round(n).toLocaleString("en-US") + suffix);
}

/** Wire drawn by p over [a, b]. */
export function Wire({
  p,
  a,
  b,
  d,
  stroke,
  width = 1.5,
  dash,
}: {
  p: MotionValue<number>;
  a: number;
  b: number;
  d: string;
  stroke: string;
  width?: number;
  dash?: string;
}) {
  const len = useSeg(p, a, b);
  const o = useTransform(p, [a, a + 0.005], [0, 1]);
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={width}
      strokeDasharray={dash}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ pathLength: dash ? undefined : len, opacity: o }}
    />
  );
}

export function Label({
  x,
  y,
  children,
  fs = 12,
  fill = MUTED,
  anchor = "start",
  opacity,
  weight = 500,
}: {
  x: number;
  y: number;
  children: ReactNode;
  fs?: number;
  fill?: string;
  anchor?: "start" | "middle" | "end";
  opacity?: Num;
  weight?: number;
}) {
  return (
    <motion.text
      className="mono"
      x={x}
      y={y}
      fontSize={fs}
      fill={fill}
      fontWeight={weight}
      textAnchor={anchor}
      style={{ opacity, whiteSpace: "pre" }}
    >
      {children}
    </motion.text>
  );
}

export function Svg({
  wide,
  children,
  w = 1200,
  h = 520,
  tw = 360,
  th = 420,
}: {
  wide: boolean;
  children: ReactNode;
  w?: number;
  h?: number;
  tw?: number;
  th?: number;
}) {
  return (
    <svg
      viewBox={wide ? `0 0 ${w} ${h}` : `0 0 ${tw} ${th}`}
      preserveAspectRatio="xMidYMid meet"
      className="w-full h-full overflow-visible"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}
