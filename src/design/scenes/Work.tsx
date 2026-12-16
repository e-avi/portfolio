import type { ReactNode } from "react";
import { motion, useTransform, type MotionValue } from "framer-motion";
import { beatWindow } from "../../data/timeline";
import {
  AMBER,
  COBALT,
  Chip,
  Label,
  LINE_N,
  PANEL_N,
  SNOW,
  Svg,
  Wire,
  chipW,
  useCount,
  type SceneProps,
} from "../kit";

const BIG = {
  fontFamily: "Archivo, sans-serif",
  fontStretch: "118%",
  fontWeight: 800,
} as const;

/**
 * One 360×400 panel per beat. Wide: all three side by side, each waking up in its beat.
 * Tall: one at a time, sliding through.
 */
function Panel({
  p,
  wide,
  i,
  n,
  title,
  children,
}: {
  p: MotionValue<number>;
  wide: boolean;
  i: number;
  n: number;
  title: string;
  children: ReactNode;
}) {
  const [a, b] = beatWindow(n, i);
  const last = i === n - 1;
  const wideO = useTransform(p, [a - 0.03, a + 0.01], [0.3, 1]);
  // Tall: neighbours crossfade on the beat boundary, so a panel stays up while its sentence is read.
  const t = last ? [a - 0.015, a] : [a - 0.015, a, b - 0.015, b];
  const tallO = useTransform(p, t, last ? [0, 1] : [0, 1, 1, 0]);
  const tallX = useTransform(p, t, last ? [40, 0] : [40, 0, 0, -40]);
  const frame = (
    <>
      <rect width={360} height={400} rx={16} fill={PANEL_N} stroke={LINE_N} />
      <Label x={20} y={34} fs={13}>
        {title}
      </Label>
    </>
  );
  return wide ? (
    <g transform={`translate(${i * 420} 60)`}>
      <motion.g style={{ opacity: wideO }}>
        {frame}
        {children}
      </motion.g>
    </g>
  ) : (
    <motion.g style={{ opacity: tallO, x: tallX }}>
      <g transform="translate(0 10)">
        {frame}
        {children}
      </g>
    </motion.g>
  );
}

const fadeIn = (p: MotionValue<number>, a: number, d = 0.03) =>
  useTransform(p, [a, a + d], [0, 1]);

/** Plays a panel's animation (written for [from, to]) inside beat i of n, done before a phone swaps it out. */
function useSlot(
  p: MotionValue<number>,
  n: number,
  i: number,
  from: number,
  to: number,
) {
  const [a, b] = beatWindow(n, i);
  return useTransform(p, [a, b - 0.06], [from, to]);
}

/** Stage 03 */
export function RealWorld({ p, wide }: SceneProps) {
  // Beats (4): .13 .3275 .525 .7225 .92
  const matrix = useSlot(p, 4, 1, 0.13, 0.393);
  const fence = useSlot(p, 4, 2, 0.393, 0.657);
  const artist = useSlot(p, 4, 3, 0.657, 0.92);
  // Wide shows three panels at a time: the row moves along one place for the fourth.
  const shift = useTransform(p, [0.71, 0.75], [0, -420]);
  const incoming = useTransform(p, [0.71, 0.75], [0, 1]);
  const outgoing = useTransform(incoming, (v) => 1 - v);
  return (
    <Svg wide={wide} h={wide ? 520 : undefined}>
      <motion.g style={{ x: wide ? shift : 0 }}>
        <motion.g style={{ opacity: wide ? outgoing : 1 }}>
          <Panel
            p={p}
            wide={wide}
            i={0}
            n={4}
            title="working as a team, with Git"
          >
            <GitFlow p={p} />
          </Panel>
        </motion.g>
        <Panel p={p} wide={wide} i={1} n={4} title="multi-tenant ad platform">
          <Matrix p={matrix} />
        </Panel>
        <Panel p={p} wide={wide} i={2} n={4} title="geo-fenced photo capture">
          <Geofence p={fence} />
        </Panel>
        <motion.g style={{ opacity: wide ? incoming : 1 }}>
          <Panel
            p={p}
            wide={wide}
            i={3}
            n={4}
            title="content platform for artists"
          >
            <Artist p={artist} />
          </Panel>
        </motion.g>
      </motion.g>
    </Svg>
  );
}

/** Two branches leave main and merge back: mine and a teammate's. */
function GitFlow({ p }: { p: MotionValue<number> }) {
  const mine = fadeIn(p, 0.2);
  const theirs = fadeIn(p, 0.23);
  const merged = fadeIn(p, 0.28);
  return (
    <>
      <Wire
        p={p}
        a={0.14}
        b={0.19}
        d="M28 210 H332"
        stroke={SNOW}
        width={2.5}
      />
      <Wire
        p={p}
        a={0.18}
        b={0.27}
        d="M64 210 C94 210 94 128 124 128 H226 C256 128 256 210 286 210"
        stroke={COBALT}
        width={2.5}
      />
      <Wire
        p={p}
        a={0.21}
        b={0.29}
        d="M110 210 C140 210 140 292 170 292 H262 C292 292 292 210 316 210"
        stroke={AMBER}
        width={2.5}
      />
      {[40, 64].map((x, i) => (
        <Commit key={x} p={p} a={0.15 + i * 0.012} x={x} y={210} fill={SNOW} />
      ))}
      {[138, 176, 214].map((x, i) => (
        <Commit
          key={x}
          p={p}
          a={0.215 + i * 0.015}
          x={x}
          y={128}
          fill={COBALT}
        />
      ))}
      {[188, 244].map((x, i) => (
        <Commit
          key={x}
          p={p}
          a={0.245 + i * 0.015}
          x={x}
          y={292}
          fill={AMBER}
        />
      ))}
      {[286, 316].map((x, i) => (
        <Commit key={x} p={p} a={0.27 + i * 0.012} x={x} y={210} fill={SNOW} />
      ))}
      <Label x={28} y={238} fs={12}>
        main
      </Label>
      <motion.g style={{ opacity: mine }}>
        <Label x={175} y={106} fs={12} anchor="middle" fill="#BFD0FF">
          my feature branch
        </Label>
      </motion.g>
      <motion.g style={{ opacity: theirs }}>
        <Label x={216} y={320} fs={12} anchor="middle" fill={AMBER}>
          a teammate's branch
        </Label>
      </motion.g>
      <motion.g style={{ opacity: merged }}>
        <Chip text="branch" x={80} y={366} fs={12} />
        <Chip text="commit" x={180} y={366} fs={12} />
        <Chip text="merge" x={274} y={366} fs={12} />
      </motion.g>
    </>
  );
}
function Commit({
  p,
  a,
  x,
  y,
  fill,
}: {
  p: MotionValue<number>;
  a: number;
  x: number;
  y: number;
  fill: string;
}) {
  const o = fadeIn(p, a, 0.012);
  return (
    <motion.circle cx={x} cy={y} r={7} fill={fill} style={{ opacity: o }} />
  );
}

const ROLES = ["Operators", "Support", "Sales", "Executives"];
function Matrix({ p }: { p: MotionValue<number> }) {
  const users = useCount(p, 0.26, 200);
  const usersO = fadeIn(p, 0.25);
  const headO = fadeIn(p, 0.15);
  return (
    <>
      <motion.g style={{ opacity: headO }}>
        <Label x={318} y={72} fs={12} anchor="end">
          4 companies
        </Label>
        {[0, 1, 2, 3].map((c) => (
          <Label key={c} x={180 + c * 46} y={96} fs={11} anchor="middle">
            {String(c + 1)}
          </Label>
        ))}
      </motion.g>
      {ROLES.map((r, ri) => (
        <g key={r}>
          <motion.g style={{ opacity: headO }}>
            <Label x={20} y={134 + ri * 52} fs={14} fill={SNOW}>
              {r}
            </Label>
          </motion.g>
          {[0, 1, 2, 3].map((c) => (
            <Cell
              key={c}
              p={p}
              x={180 + c * 46}
              y={129 + ri * 52}
              a={0.17 + (ri + c) * 0.012}
            />
          ))}
        </g>
      ))}
      <motion.g style={{ opacity: usersO }}>
        <motion.text x={20} y={372} fontSize={46} fill={SNOW} style={BIG}>
          {users}
        </motion.text>
        <Label x={340} y={370} fs={12} anchor="end">
          daily users
        </Label>
      </motion.g>
    </>
  );
}
function Cell({
  p,
  x,
  y,
  a,
}: {
  p: MotionValue<number>;
  x: number;
  y: number;
  a: number;
}) {
  const o = useTransform(p, [a, a + 0.02], [0, 1]);
  const s = useTransform(p, [a, a + 0.02], [0.4, 1]);
  return (
    <>
      <rect
        x={x - 15}
        y={y - 15}
        width={30}
        height={30}
        rx={6}
        fill="none"
        stroke={LINE_N}
      />
      <motion.rect
        x={x - 15}
        y={y - 15}
        width={30}
        height={30}
        rx={6}
        fill={SNOW}
        fillOpacity={0.85}
        style={{ opacity: o, scale: s }}
      />
    </>
  );
}

function Geofence({ p }: { p: MotionValue<number> }) {
  // phone walks from outside the fence to the site
  const x = useTransform(p, [0.42, 0.5], [300, 196]);
  const y = useTransform(p, [0.42, 0.5], [292, 206]);
  const shackle = useTransform(p, [0.505, 0.52], [0, -6]);
  const lockedO = useTransform(p, [0.505, 0.52], [1, 0]);
  const flashR = useTransform(p, [0.53, 0.56], [10, 60]);
  const flashO = useTransform(p, [0.53, 0.535, 0.56], [0, 0.55, 0]);
  const upY = useTransform(p, [0.555, 0.6], [0, -40]);
  const upO = useTransform(p, [0.555, 0.565, 0.59, 0.6], [0, 1, 1, 0]);
  const after = useTransform(p, [0.52, 0.54], [0, 1]);
  const chipsO = fadeIn(p, 0.58);
  return (
    <>
      <g stroke={LINE_N} strokeWidth={1} fill="none" opacity={0.7}>
        <path d="M0 140 H360 M0 262 H360 M110 50 V320 M262 50 V320" />
      </g>
      <circle
        cx={180}
        cy={196}
        r={88}
        fill="rgba(91,140,255,0.07)"
        stroke={COBALT}
        strokeDasharray="6 6"
        strokeWidth={1.5}
      />
      <rect x={173} y={189} width={14} height={14} rx={3} fill={COBALT} />
      <Label x={180} y={228} fs={11} anchor="middle" fill="#BFD0FF">
        site
      </Label>
      <motion.circle
        cx={0}
        cy={0}
        fill={SNOW}
        style={{ x, y, r: flashR, opacity: flashO }}
      />
      <motion.g style={{ x, y }}>
        <rect
          x={-17}
          y={-28}
          width={34}
          height={56}
          rx={6}
          fill={PANEL_N}
          stroke={SNOW}
          strokeWidth={1.5}
        />
        <circle cx={0} cy={-2} r={7} fill="none" stroke={SNOW} />
        <g transform="translate(0 -46)">
          <rect x={-9} y={-6} width={18} height={14} rx={3} fill={SNOW} />
          <motion.path
            d="M-5.5 -6 V-11 a5.5 5.5 0 0 1 11 0 V-6"
            fill="none"
            stroke={SNOW}
            strokeWidth={2}
            style={{ y: shackle }}
          />
        </g>
        <motion.g style={{ y: upY, opacity: upO }}>
          <path
            d="M28 -10 V-30 M21 -23 L28 -30 L35 -23"
            stroke={SNOW}
            strokeWidth={2}
            fill="none"
            strokeLinecap="round"
          />
        </motion.g>
      </motion.g>
      <motion.g style={{ opacity: lockedO }}>
        <Label x={20} y={380} fs={12}>
          outside the site: camera locked
        </Label>
      </motion.g>
      <motion.g style={{ opacity: after }}>
        <Label x={20} y={380} fs={12} fill={SNOW}>
          inside the site: photo uploaded
        </Label>
      </motion.g>
      <motion.g style={{ opacity: chipsO }}>
        <Chip text="lazy loading" x={78} y={344} fs={12} />
        <Chip text="Kafka" x={176} y={344} fs={12} />
      </motion.g>
    </>
  );
}

function Artist({ p }: { p: MotionValue<number> }) {
  const up = useTransform(p, [0.68, 0.75], [0, 1]);
  const liveO = fadeIn(p, 0.76);
  const pulse = useTransform(
    p,
    (v) => 0.35 + 0.65 * Math.abs(Math.sin(v * 140)),
  );
  const stampO = useTransform(p, [0.82, 0.84], [0, 1]);
  const stampS = useTransform(p, [0.82, 0.85], [1.7, 1]);
  const bookO = fadeIn(p, 0.8);
  return (
    <>
      <Label x={20} y={76} fs={12}>
        upload
      </Label>
      <rect x={20} y={88} width={320} height={8} rx={4} fill={LINE_N} />
      <motion.rect
        x={20}
        y={88}
        width={320}
        height={8}
        rx={4}
        fill={SNOW}
        style={{ scaleX: up, originX: 0 }}
      />
      <rect
        x={20}
        y={118}
        width={320}
        height={160}
        rx={10}
        fill="#060B14"
        stroke={LINE_N}
      />
      <path d="M170 182 L170 214 L196 198 Z" fill={LINE_N} />
      <motion.g style={{ opacity: liveO }}>
        <rect
          x={34}
          y={132}
          width={64}
          height={24}
          rx={6}
          fill={PANEL_N}
          stroke={LINE_N}
        />
        <motion.circle
          cx={48}
          cy={144}
          r={4.5}
          fill={AMBER}
          style={{ opacity: pulse }}
        />
        <Label x={58} y={148.5} fs={12} fill={SNOW} weight={700}>
          LIVE
        </Label>
        <Label x={326} y={266} fs={11} anchor="end">
          live video streaming
        </Label>
      </motion.g>
      <motion.g style={{ opacity: bookO }}>
        <Label x={20} y={326} fs={12}>
          organizations
        </Label>
        <Label x={20} y={344} fs={12}>
          hire artists
        </Label>
        <Label x={20} y={362} fs={12}>
          for events
        </Label>
      </motion.g>
      <g transform="translate(258 338) rotate(-8)">
        <motion.g style={{ opacity: stampO, scale: stampS }}>
          <rect
            x={-74}
            y={-26}
            width={148}
            height={52}
            rx={8}
            fill="none"
            stroke={SNOW}
            strokeWidth={2.5}
          />
          <Label x={0} y={8} fs={22} fill={SNOW} anchor="middle" weight={700}>
            BOOKED
          </Label>
        </motion.g>
      </g>
    </>
  );
}

// Phone panels leave just before their beat ends, so freeze each storyboard frame while its panel is up.
RealWorld.frames = [0.3, 0.47, 0.66, 1];

/** Stage 06 */
export function Cloud({ p, wide }: SceneProps) {
  return (
    <Svg wide={wide}>
      <Panel p={p} wide={wide} i={0} n={3} title="AWS: artist platform">
        <Aws p={p} />
      </Panel>
      <Panel p={p} wide={wide} i={1} n={3} title="GCP: billing platform">
        <Billing p={p} />
      </Panel>
      <Panel p={p} wide={wide} i={2} n={3} title="GCP: Drive classification">
        <Drive p={p} />
      </Panel>
    </Svg>
  );
}
Cloud.frames = [0.34, 0.6, 1];

function Aws({ p }: { p: MotionValue<number> }) {
  const topO = fadeIn(p, 0.15);
  return (
    <>
      <motion.g style={{ opacity: topO }}>
        <Chip text="artist platform" x={180} y={84} fs={14} />
        <path d="M180 100 V140" stroke={LINE_N} strokeWidth={1.5} />
      </motion.g>
      {[
        ["EC2", "compute"],
        ["RDS", "database"],
        ["AWS storage", "uploads"],
      ].map(([name, sub], i) => (
        <Block key={name} p={p} i={i} name={name} sub={sub} />
      ))}
    </>
  );
}
function Block({
  p,
  i,
  name,
  sub,
}: {
  p: MotionValue<number>;
  i: number;
  name: string;
  sub: string;
}) {
  const a = 0.18 + i * 0.04;
  const o = useTransform(p, [a, a + 0.03], [0, 1]);
  const y = useTransform(p, [a, a + 0.03], [-24, 0]);
  return (
    <motion.g style={{ opacity: o, y }}>
      <rect
        x={50}
        y={148 + i * 72}
        width={260}
        height={58}
        rx={10}
        fill="none"
        stroke={SNOW}
        strokeOpacity={0.7}
      />
      <Label x={72} y={183 + i * 72} fs={17} fill={SNOW} weight={600}>
        {name}
      </Label>
      <Label x={290} y={182 + i * 72} fs={12} anchor="end">
        {sub}
      </Label>
    </motion.g>
  );
}

function Billing({ p }: { p: MotionValue<number> }) {
  const docO = fadeIn(p, 0.41);
  const custO = fadeIn(p, 0.53);
  const cust = useCount(p, 0.53, 1000);
  return (
    <>
      {[
        ["usage costs", 82],
        ["+ margin", 196],
        ["− discount", 294],
      ].map(([t, x], i) => (
        <Fold
          key={t as string}
          p={p}
          i={i}
          text={t as string}
          x={x as number}
        />
      ))}
      <motion.g style={{ opacity: docO }}>
        <rect
          x={92}
          y={120}
          width={176}
          height={196}
          rx={8}
          fill="rgba(232,238,247,0.05)"
          stroke={SNOW}
          strokeOpacity={0.8}
        />
        <Label x={110} y={150} fs={15} fill={SNOW} weight={600}>
          invoice
        </Label>
        <Label x={110} y={170} fs={11}>
          per project
        </Label>
      </motion.g>
      {[0, 1, 2, 3].map((k) => (
        <Line key={k} p={p} k={k} />
      ))}
      <motion.g style={{ opacity: custO }}>
        <motion.text x={20} y={374} fontSize={42} fill={SNOW} style={BIG}>
          {cust}
        </motion.text>
        <Label x={340} y={366} fs={12} anchor="end">
          customers of
        </Label>
        <Label x={340} y={382} fs={12} anchor="end">
          one partner
        </Label>
      </motion.g>
    </>
  );
}
function Fold({
  p,
  i,
  text,
  x,
}: {
  p: MotionValue<number>;
  i: number;
  text: string;
  x: number;
}) {
  const a = 0.4 + i * 0.012;
  const o = useTransform(p, [a, a + 0.02, 0.47, 0.5], [0, 1, 1, 0]);
  const cx = useTransform(p, [0.46, 0.5], [x, 180]);
  const cy = useTransform(p, [0.46, 0.5], [80, 210]);
  const s = useTransform(p, [0.46, 0.5], [1, 0.5]);
  return <Chip text={text} x={cx} y={cy} fs={13} opacity={o} scale={s} />;
}
function Line({ p, k }: { p: MotionValue<number>; k: number }) {
  const a = 0.49 + k * 0.012;
  const s = useTransform(p, [a, a + 0.025], [0, 1]);
  return (
    <>
      <motion.rect
        x={110}
        y={192 + k * 28}
        width={70}
        height={7}
        rx={3.5}
        fill={SNOW}
        fillOpacity={0.35}
        style={{ scaleX: s, originX: 0 }}
      />
      <motion.rect
        x={204}
        y={192 + k * 28}
        width={46}
        height={7}
        rx={3.5}
        fill={SNOW}
        fillOpacity={0.6}
        style={{ scaleX: s, originX: 1 }}
      />
    </>
  );
}

const FILES = [
  { y: 82, label: "high", row: "doc-1   high    rule" },
  { y: 132, label: "low", row: "sheet-2 low     DLP" },
  { y: 182, label: "medium", row: "pdf-3   medium  DLP" },
];
function Drive({ p }: { p: MotionValue<number> }) {
  const gateO = fadeIn(p, 0.63);
  const auditO = fadeIn(p, 0.64);
  return (
    <>
      {FILES.map((f, i) => (
        <File key={i} p={p} i={i} y={f.y} label={f.label} />
      ))}
      <motion.g style={{ opacity: gateO }}>
        <rect
          x={136}
          y={64}
          width={92}
          height={62}
          rx={8}
          fill={PANEL_N}
          stroke={SNOW}
          strokeOpacity={0.8}
        />
        <Label x={182} y={100} fs={13} fill={SNOW} anchor="middle">
          rules
        </Label>
        <rect
          x={136}
          y={140}
          width={92}
          height={62}
          rx={8}
          fill={PANEL_N}
          stroke={SNOW}
          strokeOpacity={0.8}
        />
        <Label x={182} y={176} fs={13} fill={SNOW} anchor="middle">
          Cloud DLP
        </Label>
      </motion.g>
      <motion.g style={{ opacity: auditO }}>
        <Label x={20} y={252} fs={12}>
          BigQuery audit log
        </Label>
        <line x1={20} x2={340} y1={264} y2={264} stroke={LINE_N} />
      </motion.g>
      {FILES.map((f, i) => (
        <AuditRow key={i} p={p} i={i} text={f.row} />
      ))}
      <motion.g style={{ opacity: fadeIn(p, 0.86) }}>
        <Label x={20} y={384} fs={12} fill={SNOW}>
          rolled out to the whole organization
        </Label>
      </motion.g>
    </>
  );
}
function File({
  p,
  i,
  y,
  label,
}: {
  p: MotionValue<number>;
  i: number;
  y: number;
  label: string;
}) {
  const a = 0.7 + i * 0.04;
  const x = useTransform(p, [a, a + 0.04], [52, 290]);
  const o = useTransform(p, [0.63, 0.65], [0, 1]);
  const tagO = useTransform(p, [a + 0.035, a + 0.045], [0, 1]);
  return (
    <motion.g style={{ x, opacity: o }}>
      <path
        d={`M-14 ${y - 18} h20 l8 8 v28 h-28 Z`}
        fill={PANEL_N}
        stroke={SNOW}
        strokeWidth={1.4}
      />
      <motion.g style={{ opacity: tagO }}>
        <Chip
          text={label}
          x={0}
          y={y + 16}
          fs={10}
          tone={label === "high" ? "amber" : "line"}
        />
      </motion.g>
    </motion.g>
  );
}
function AuditRow({
  p,
  i,
  text,
}: {
  p: MotionValue<number>;
  i: number;
  text: string;
}) {
  const a = 0.75 + i * 0.04;
  const o = useTransform(p, [a, a + 0.02], [0, 1]);
  return (
    <motion.g style={{ opacity: o }}>
      <Label x={20} y={290 + i * 26} fs={12} fill={SNOW}>
        {text}
      </Label>
    </motion.g>
  );
}

/** A dot that travels a route between scroll points a and b (and back, if you scroll up). */
function Hop({
  p,
  a,
  b,
  pts,
}: {
  p: MotionValue<number>;
  a: number;
  b: number;
  pts: number[][];
}) {
  const times = pts.map((_, i) => a + ((b - a) * i) / (pts.length - 1));
  const x = useTransform(
    p,
    times,
    pts.map((q) => q[0]),
  );
  const y = useTransform(
    p,
    times,
    pts.map((q) => q[1]),
  );
  const o = useTransform(p, [a - 0.01, a, b, b + 0.01], [0, 1, 1, 0]);
  return <motion.circle r={8} fill={AMBER} style={{ x, y, opacity: o }} />;
}

/** An agent (or its outcome) that lights up once the work reaches it. */
function Node({
  p,
  at,
  text,
  x,
  y,
  fs,
  done = false,
}: {
  p: MotionValue<number>;
  at: number;
  text: string;
  x: number;
  y: number;
  fs: number;
  done?: boolean;
}) {
  const lit = fadeIn(p, at, 0.02);
  const w = chipW(text, fs);
  return (
    <>
      <Chip text={text} x={x} y={y} fs={fs} tone={done ? "ghost" : "line"} />
      {done && (
        <Chip text={text} x={x} y={y} fs={fs} tone="cobalt" opacity={lit} />
      )}
      <motion.rect
        x={x - w / 2 - 3}
        y={y - fs - 3}
        width={w + 6}
        height={fs * 2 + 6}
        rx={fs * 0.5}
        fill="none"
        stroke={done ? COBALT : AMBER}
        strokeWidth={2}
        style={{ opacity: lit }}
      />
    </>
  );
}

/** Stage 07: agents on Paperclip collaborating towards an outcome, with n8n beside them. */
export function Agentic({ p, wide }: SceneProps) {
  // Beats (4): .13 .3275 .525 .7225 .92
  const net = fadeIn(p, 0.14);
  const n8n = useTransform(p, [0.71, 0.74], [0.3, 1]);
  const fs = wide ? 15 : 11;

  // [label, x, y] for each agent; the last entry of a row is its outcome.
  const hub: [number, number] = wide ? [90, 200] : [180, 30];
  const sales: [string, number, number][] = wide
    ? [
        ["research agent", 320, 110],
        ["outreach agent", 550, 110],
        ["follow-up agent", 790, 110],
        ["sales outcome", 1080, 110],
      ]
    : [
        ["research", 92, 100],
        ["outreach", 92, 158],
        ["follow-up", 92, 216],
        ["sales done", 92, 306],
      ];
  const social: [string, number, number][] = wide
    ? [
        ["planner", 290, 270],
        ["writer", 460, 270],
        ["designer", 640, 270],
        ["publisher", 830, 270],
        ["posts live", 1080, 270],
      ]
    : [
        ["planner", 268, 90],
        ["writer", 268, 140],
        ["designer", 268, 190],
        ["publisher", 268, 240],
        ["posts live", 268, 306],
      ];
  const route = (row: [string, number, number][]) => [
    hub,
    ...row.map(([, x, y]) => [x, y]),
  ];
  const path = (row: [string, number, number][]) =>
    "M" +
    route(row)
      .map((q) => q.join(" "))
      .join(" L");
  // the loop that sends a rejected draft back to the writer
  const loop = wide
    ? "M830 290 C830 345 460 345 460 290"
    : "M314 240 C352 230 352 150 314 140";

  return (
    <Svg wide={wide}>
      <motion.g style={{ opacity: net }}>
        <path d={path(sales)} fill="none" stroke={LINE_N} strokeWidth={2} />
        <path d={path(social)} fill="none" stroke={LINE_N} strokeWidth={2} />
        <path
          d={loop}
          fill="none"
          stroke={LINE_N}
          strokeWidth={1.5}
          strokeDasharray="4 5"
        />
        <Label
          x={wide ? 320 : 62}
          y={wide ? 68 : 34}
          fs={wide ? 13 : 11}
          anchor="middle"
        >
          sales pipeline
        </Label>
        <Label
          x={wide ? 290 : 296}
          y={wide ? 232 : 34}
          fs={wide ? 13 : 11}
          anchor="middle"
        >
          {wide ? "social media pipeline" : "social pipeline"}
        </Label>
        <Label
          x={wide ? 645 : 180}
          y={wide ? 356 : 340}
          fs={11}
          anchor="middle"
        >
          rejected drafts loop back
        </Label>
        <Chip text="Paperclip" x={hub[0]} y={hub[1]} fs={fs} tone="solid" />
        {wide && (
          <Label x={hub[0]} y={hub[1] + 36} fs={11} anchor="middle">
            orchestrator
          </Label>
        )}
      </motion.g>

      <Hop p={p} a={0.34} b={0.5} pts={route(sales)} />
      <Hop p={p} a={0.54} b={0.7} pts={route(social)} />

      <motion.g style={{ opacity: net }}>
        {sales.map(([text, x, y], i) => (
          <Node
            key={text}
            p={p}
            at={0.34 + 0.04 * (i + 1) - 0.01}
            text={text}
            x={x}
            y={y}
            fs={fs}
            done={i === 3}
          />
        ))}
        {social.map(([text, x, y], i) => (
          <Node
            key={text}
            p={p}
            at={0.54 + 0.032 * (i + 1) - 0.01}
            text={text}
            x={x}
            y={y}
            fs={fs}
            done={i === 4}
          />
        ))}
      </motion.g>

      <motion.g style={{ opacity: n8n }}>
        <rect
          x={0}
          y={wide ? 396 : 356}
          width={wide ? 1200 : 360}
          height={wide ? 110 : 62}
          rx={14}
          fill={PANEL_N}
          stroke={LINE_N}
        />
        <Label
          x={wide ? 28 : 14}
          y={wide ? 458 : 391}
          fs={wide ? 17 : 12}
          fill={SNOW}
          weight={600}
        >
          n8n
        </Label>
        <path
          d={wide ? "M110 451 H1160" : "M48 387 H346"}
          stroke={LINE_N}
          strokeWidth={2}
        />
      </motion.g>
      <Hop
        p={p}
        a={0.74}
        b={0.9}
        pts={
          wide
            ? [
                [110, 451],
                [1160, 451],
              ]
            : [
                [48, 387],
                [346, 387],
              ]
        }
      />
      <motion.g style={{ opacity: n8n }}>
        <Chip
          text="invoices"
          x={wide ? 420 : 122}
          y={wide ? 451 : 387}
          fs={fs}
        />
        <Chip
          text="document updates"
          x={wide ? 800 : 256}
          y={wide ? 451 : 387}
          fs={fs}
        />
      </motion.g>
    </Svg>
  );
}
