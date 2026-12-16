import { motion, useTransform, type MotionValue } from "framer-motion";
import {
  AMBER,
  Chip,
  INK,
  Label,
  LINE_P,
  MUTED,
  Svg,
  Typed,
  cw,
  type SceneProps,
} from "../kit";

// Beats (3): .13 .393 .657 .92

const SRC = "let x = 2 + 3;";
const TOKENS = [
  { t: "let", at: 0, kind: "keyword" },
  { t: "x", at: 4, kind: "name" },
  { t: "=", at: 6, kind: "assign" },
  { t: "2", at: 8, kind: "number" },
  { t: "+", at: 10, kind: "operator" },
  { t: "3", at: 12, kind: "number" },
  { t: ";", at: 13, kind: "end" },
];

/** Stage 01: a line of source splits into tokens, the tokens become a syntax tree, then a first OS boots. */
export function Foundation({ p, wide }: SceneProps) {
  const L = wide
    ? {
        src: { x: 40, y: 96, fs: 46 },
        row: { y: 224, xs: [80, 190, 290, 390, 490, 590, 690], fs: 22 },
        tree: [
          [950, 80],
          [810, 220],
          null,
          [1010, 370],
          [1090, 220],
          [1160, 370],
          null,
        ],
        term: { x: 40, y: 320, w: 620, h: 180, fs: 17, lh: 34 },
      }
    : {
        src: { x: 16, y: 52, fs: 27 },
        row: { y: 118, xs: [36, 86, 128, 170, 212, 254, 296], fs: 14 },
        tree: [
          [180, 168],
          [108, 228],
          null,
          [214, 290],
          [252, 228],
          [300, 290],
          null,
        ],
        term: { x: 0, y: 326, w: 360, h: 94, fs: 12, lh: 19 },
      };
  const s = L.src;
  const srcO = useTransform(p, [0.4, 0.44], [1, 0.22]);
  // The line starts large in the middle, then rises to its place just before it splits into tokens.
  const liftY = useTransform(p, [0.35, 0.4], [wide ? 140 : 120, 0]);
  const liftS = useTransform(p, [0.35, 0.4], [wide ? 1.35 : 1.2, 1]);
  const labelO = useTransform(p, [0.45, 0.48, 0.52, 0.55], [0, 1, 1, 0]);
  const termO = useTransform(p, [0.66, 0.69], [0, 1]);
  const t = L.term;
  const lines = [
    { text: "> boot", fill: MUTED, a: 0.7, b: 0.72 },
    { text: "kernel loaded ........ ok", fill: INK, a: 0.73, b: 0.77 },
    { text: "> ping", fill: MUTED, a: 0.79, b: 0.81 },
    { text: "reply received ....... ok", fill: INK, a: 0.82, b: 0.86 },
  ];
  return (
    <Svg wide={wide}>
      <motion.g style={{ y: liftY, scale: liftS, originX: 0 }}>
        <Label x={s.x} y={s.y - s.fs - (wide ? 14 : 8)} fs={wide ? 13 : 11}>
          source
        </Label>
        <motion.g style={{ opacity: srcO }}>
          <Typed
            p={p}
            a={0.13}
            b={0.3}
            text={SRC}
            x={s.x}
            y={s.y}
            fs={s.fs}
            fill={INK}
            caret
            weight={600}
          />
        </motion.g>
      </motion.g>
      {wide && (
        <motion.g style={{ opacity: labelO }}>
          {TOKENS.map((k, i) => (
            <Label
              key={k.t + i}
              x={L.row.xs[i]}
              y={L.row.y + 44}
              fs={12}
              anchor="middle"
            >
              {k.kind}
            </Label>
          ))}
        </motion.g>
      )}
      {/* syntax tree edges: let → x, let → +, + → 2, + → 3 */}
      {[
        [0, 1],
        [0, 4],
        [4, 3],
        [4, 5],
      ].map(([a, b], i) => {
        const A = L.tree[a]!;
        const B = L.tree[b]!;
        return (
          <Edge
            key={i}
            p={p}
            a={0.58 + i * 0.015}
            d={`M${A[0]} ${A[1]} L${B[0]} ${B[1]}`}
          />
        );
      })}
      {TOKENS.map((k, i) => (
        <Token
          key={i}
          p={p}
          i={i}
          start={[s.x + (k.at + k.t.length / 2) * cw(s.fs), s.y - s.fs * 0.35]}
          row={[L.row.xs[i], L.row.y]}
          tree={L.tree[i] as [number, number] | null}
          fs={L.row.fs}
        />
      ))}
      <motion.g style={{ opacity: termO }}>
        <rect
          x={t.x}
          y={t.y}
          width={t.w}
          height={t.h}
          rx={12}
          fill="#FFFFFF"
          stroke={LINE_P}
        />
        <Label
          x={t.x + t.w - 16}
          y={t.y + (wide ? 28 : 20)}
          fs={wide ? 12 : 10}
          anchor="end"
        >
          my first OS
        </Label>
      </motion.g>
      {lines.map((ln, i) => (
        <Typed
          key={i}
          p={p}
          a={ln.a}
          b={ln.b}
          text={ln.text}
          x={t.x + (wide ? 24 : 14)}
          y={t.y + (wide ? 44 : 22) + i * t.lh + (wide ? 0 : 0)}
          fs={t.fs}
          fill={ln.fill}
        />
      ))}
    </Svg>
  );
}

function Edge({ p, a, d }: { p: MotionValue<number>; a: number; d: string }) {
  const len = useTransform(p, [a, a + 0.04], [0, 1]);
  const o = useTransform(p, [a, a + 0.005], [0, 1]);
  return (
    <motion.path
      d={d}
      stroke={INK}
      strokeWidth={1.5}
      fill="none"
      style={{ pathLength: len, opacity: o }}
    />
  );
}

function Token({
  p,
  i,
  start,
  row,
  tree,
  fs,
}: {
  p: MotionValue<number>;
  i: number;
  start: number[];
  row: number[];
  tree: [number, number] | null;
  fs: number;
}) {
  const a = 0.4 + i * 0.008;
  const end = tree ?? row;
  const x = useTransform(
    p,
    [a, a + 0.05, 0.52 + i * 0.006, 0.6],
    [start[0], row[0], row[0], end[0]],
  );
  const y = useTransform(
    p,
    [a, a + 0.05, 0.52 + i * 0.006, 0.6],
    [start[1], row[1], row[1], end[1]],
  );
  const o = useTransform(
    p,
    tree ? [a - 0.01, a] : [a - 0.01, a, 0.52, 0.56],
    tree ? [0, 1] : [0, 1, 1, 0],
  );
  return (
    <Chip
      text={TOKENS[i].t}
      x={x}
      y={y}
      fs={fs}
      dark={false}
      tone={TOKENS[i].t === "x" ? "amber" : "line"}
      opacity={o}
      width={Math.max(fs * 2, TOKENS[i].t.length * cw(fs) + fs * 1.3)}
    />
  );
}

// 16 x 12 pixel dog, side view, facing right.
const DOG = [
  "................",
  "............#...",
  "...........###..",
  "...........#####",
  "#..........####.",
  ".#........###...",
  "..#########.....",
  "..#########.....",
  "..#########.....",
  "..##.....##.....",
  "..##.....##.....",
  "..##.....##.....",
];
const CELLS = DOG.flatMap((row, r) =>
  [...row].map((ch, c) => ({ r, c, on: ch === "#" })),
).filter((d) => d.on);
const STREAM = [3, 9, 14, 20, 26, 31, 37, 42, 47, 52].map(
  (k) => CELLS[k % CELLS.length],
);

/** Stage 02: a pixel dog is scanned, its cells stream through a small network, out comes "age". */
export function MachineLearning({ p, wide }: SceneProps) {
  const L = wide
    ? {
        grid: { x: 40, y: 64, s: 24 },
        layers: [
          { x: 580, ys: [90, 152, 214, 276, 338, 400] },
          { x: 770, ys: [121, 183, 245, 307, 369] },
          { x: 950, ys: [183, 245, 307] },
        ],
        out: [1110, 245],
        breeds: {
          label: [40, 404],
          chips: [
            [118, 440],
            [272, 440],
            [420, 440],
          ] as number[][],
          fs: 14,
        },
      }
    : {
        grid: { x: 10, y: 22, s: 11 },
        layers: [
          { x: 50, ys: [196, 232, 268, 304, 340, 376] },
          { x: 150, ys: [214, 250, 286, 322, 358] },
          { x: 240, ys: [250, 286, 322] },
        ],
        out: [312, 286],
        breeds: {
          label: [208, 30],
          chips: [
            [272, 58],
            [272, 96],
            [272, 134],
          ] as number[][],
          fs: 11,
        },
      };
  const g = L.grid;
  const scanX = useTransform(p, [0.4, 0.47], [g.x, g.x + 16 * g.s]);
  const scanO = useTransform(p, [0.395, 0.405, 0.465, 0.475], [0, 1, 1, 0]);
  const netO = useTransform(p, [0.41, 0.46], [0, 1]);
  const lit = useTransform(p, [0.52, 0.58], [0, 1]);
  const ageO = useTransform(p, [0.58, 0.61], [0, 1]);
  const ageS = useTransform(p, [0.58, 0.62], [0.5, 1]);
  const breedLabelO = useTransform(p, [0.66, 0.69], [0, 1]);
  const wires: string[] = [];
  for (let k = 0; k < 2; k++)
    for (const y1 of L.layers[k].ys)
      for (const y2 of L.layers[k + 1].ys)
        wires.push(`M${L.layers[k].x} ${y1} L${L.layers[k + 1].x} ${y2}`);
  const lastL = L.layers[2];
  return (
    <Svg wide={wide}>
      <Label x={g.x} y={g.y - (wide ? 16 : 6)} fs={wide ? 13 : 10}>
        {wide ? "input, 16 × 12" : ""}
      </Label>
      {/* faint pixel grid */}
      <g opacity={0.5}>
        {DOG.map((row, r) =>
          [...row].map((_, c) => (
            <rect
              key={`${r}-${c}`}
              x={g.x + c * g.s + 0.5}
              y={g.y + r * g.s + 0.5}
              width={g.s - 1}
              height={g.s - 1}
              fill="none"
              stroke={LINE_P}
              strokeWidth={0.5}
            />
          )),
        )}
      </g>
      {CELLS.map((d, i) => (
        <Pixel
          key={i}
          p={p}
          x={g.x + d.c * g.s}
          y={g.y + d.r * g.s}
          s={g.s}
          a={0.15 + (d.c / 16) * 0.13}
        />
      ))}
      <motion.rect
        y={g.y - 6}
        width={3}
        height={12 * g.s + 12}
        fill={AMBER}
        style={{ x: scanX, opacity: scanO }}
      />
      <motion.g style={{ opacity: netO }}>
        <path
          d={wires.join(" ")}
          stroke={INK}
          strokeOpacity={0.16}
          strokeWidth={1}
          fill="none"
        />
        {lastL.ys.map((y) => (
          <path
            key={y}
            d={`M${lastL.x} ${y} L${L.out[0] - (wide ? 44 : 26)} ${L.out[1]}`}
            stroke={INK}
            strokeOpacity={0.3}
            strokeWidth={1}
            fill="none"
          />
        ))}
        {L.layers.map((layer, k) =>
          layer.ys.map((y) => (
            <circle
              key={`${k}-${y}`}
              cx={layer.x}
              cy={y}
              r={wide ? 9 : 6}
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth={1.5}
            />
          )),
        )}
      </motion.g>
      <motion.g style={{ opacity: lit }}>
        {L.layers.map((layer, k) =>
          layer.ys.map((y) => (
            <circle
              key={`${k}-${y}`}
              cx={layer.x}
              cy={y}
              r={wide ? 4 : 3}
              fill={INK}
            />
          )),
        )}
      </motion.g>
      {STREAM.map((d, i) => (
        <Stream
          key={i}
          p={p}
          i={i}
          from={[g.x + d.c * g.s, g.y + d.r * g.s]}
          to={[L.layers[0].x - 4, L.layers[0].ys[i % 6] - 4]}
          s={wide ? 9 : 6}
        />
      ))}
      {wide && (
        <motion.g style={{ opacity: netO }}>
          {["input", "hidden", "output"].map((t, k) => (
            <Label key={t} x={L.layers[k].x} y={440} fs={12} anchor="middle">
              {t}
            </Label>
          ))}
        </motion.g>
      )}
      <Chip
        text="age"
        x={L.out[0]}
        y={L.out[1]}
        fs={wide ? 22 : 14}
        tone="amber"
        dark={false}
        opacity={ageO}
        scale={ageS}
      />
      <motion.g style={{ opacity: breedLabelO }}>
        <Label x={L.breeds.label[0]} y={L.breeds.label[1]} fs={wide ? 13 : 10}>
          breeds
        </Label>
      </motion.g>
      {["German Shepherd", "Labrador", "Golden Retriever"].map((b, i) => (
        <Breed
          key={b}
          p={p}
          i={i}
          text={b}
          at={L.breeds.chips[i]}
          fs={L.breeds.fs}
        />
      ))}
    </Svg>
  );
}

function Pixel({
  p,
  x,
  y,
  s,
  a,
}: {
  p: MotionValue<number>;
  x: number;
  y: number;
  s: number;
  a: number;
}) {
  const o = useTransform(p, [a, a + 0.02], [0, 1]);
  return (
    <motion.rect
      x={x + 1}
      y={y + 1}
      width={s - 2}
      height={s - 2}
      rx={1.5}
      fill={INK}
      style={{ opacity: o }}
    />
  );
}

function Stream({
  p,
  i,
  from,
  to,
  s,
}: {
  p: MotionValue<number>;
  i: number;
  from: number[];
  to: number[];
  s: number;
}) {
  const a = 0.44 + i * 0.008;
  const x = useTransform(p, [a, a + 0.06], [from[0], to[0]]);
  const y = useTransform(p, [a, a + 0.06], [from[1], to[1]]);
  const o = useTransform(p, [a, a + 0.01, a + 0.05, a + 0.06], [0, 1, 1, 0]);
  return (
    <motion.rect
      width={s}
      height={s}
      rx={1.5}
      fill={AMBER}
      style={{ x, y, opacity: o }}
    />
  );
}

function Breed({
  p,
  i,
  text,
  at,
  fs,
}: {
  p: MotionValue<number>;
  i: number;
  text: string;
  at: number[];
  fs: number;
}) {
  const a = 0.67 + i * 0.03;
  const o = useTransform(p, [a, a + 0.03], [0, 1]);
  const y = useTransform(p, [a, a + 0.03], [at[1] + 12, at[1]]);
  return <Chip text={text} x={at[0]} y={y} fs={fs} dark={false} opacity={o} />;
}
