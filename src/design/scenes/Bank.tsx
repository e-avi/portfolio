import type { ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  AMBER,
  Chip,
  Label,
  LINE_N,
  MUTED,
  PANEL_N,
  SNOW,
  Svg,
  Wire,
  useCount,
  useSeg,
  type SceneProps,
} from "../kit";

const APPS = ["Booking", "Activation", "TV display", "Counter", "Dashboards"];

function Card({
  x,
  y,
  w,
  h,
  name,
  show,
  lit,
  fs,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  name: string;
  show: MotionValue<number>;
  lit: MotionValue<number>;
  fs: number;
  children?: ReactNode;
}) {
  return (
    <motion.g style={{ opacity: show }}>
      <g transform={`translate(${x} ${y})`}>
        <rect width={w} height={h} rx={10} fill={PANEL_N} stroke={LINE_N} />
        <motion.rect
          width={w}
          height={h}
          rx={10}
          fill="none"
          stroke={SNOW}
          strokeWidth={1.5}
          style={{ opacity: lit }}
        />
        <Label x={fs} y={fs * 1.75} fs={fs} fill={SNOW}>
          {name}
        </Label>
        {children}
      </g>
    </motion.g>
  );
}

/** Stage 04: a token's trip through the five apps, then the branch becomes one of 20,000. */
export function Architecture({ p, wide }: SceneProps) {
  // Beat windows (4 beats): .13 .3275 .525 .7225 .92
  const show = [0, 1, 2, 3, 4].map((i) =>
    useTransform(p, [0.15 + i * 0.03, 0.18 + i * 0.03], [0, 1]),
  );
  const bus = useSeg(p, 0.2, 0.32);

  // Where the token rests in each app.
  const W = wide
    ? {
        card: { w: 200, h: 150 },
        xs: [30, 265, 500, 735, 970],
        y: 80,
        rest: [
          [172, 165],
          [407, 182],
          [600, 184],
          [900, 175],
          [1070, 192],
        ] as [number, number][],
      }
    : {
        card: { w: 300, h: 62 },
        xs: [14, 14, 14, 14, 14],
        y: 0,
        rest: [
          [284, 47],
          [284, 127],
          [284, 207],
          [284, 287],
          [284, 367],
        ] as [number, number][],
      };
  const busY = wide ? 370 : 420;
  const busX = 348;

  // Token keyframes: appear in Booking, hop app to app (wide: via the event bus; tall: drops straight down).
  const T = [
    0.34, 0.37, 0.39, 0.42, 0.44, 0.53, 0.55, 0.58, 0.6, 0.64, 0.66, 0.68, 0.7,
  ];
  const r = W.rest;
  const kx = wide
    ? [
        r[0][0],
        r[0][0],
        r[0][0],
        r[1][0],
        r[1][0],
        r[1][0],
        r[1][0],
        r[2][0],
        r[2][0],
        r[2][0],
        r[2][0],
        r[3][0],
        r[3][0],
      ]
    : T.map(() => r[0][0]);
  const ky = wide
    ? [
        r[0][1],
        r[0][1],
        busY,
        busY,
        r[1][1],
        r[1][1],
        busY,
        busY,
        r[2][1],
        r[2][1],
        busY,
        busY,
        r[3][1],
      ]
    : [
        r[0][1],
        r[0][1],
        (r[0][1] + r[1][1]) / 2,
        r[1][1],
        r[1][1],
        r[1][1],
        (r[1][1] + r[2][1]) / 2,
        r[2][1],
        r[2][1],
        r[2][1],
        (r[2][1] + r[3][1]) / 2,
        r[3][1],
        r[3][1],
      ];
  const tx = useTransform(p, T, kx);
  const ty = useTransform(p, T, ky);
  const tO = useTransform(
    p,
    [0.335, 0.35, 0.595, 0.605, 0.635, 0.645, 0.715, 0.73],
    wide ? [0, 1, 1, 0, 0, 1, 1, 0] : [0, 1, 1, 1, 1, 1, 1, 0], // wide: the token goes "into" the TV screen
  );
  const tS = useTransform(p, [0.335, 0.36], [0.4, 1]);

  // Which app the token is in.
  const lit = [
    useTransform(p, [0.34, 0.35, 0.38, 0.39], [0, 1, 1, 0]),
    useTransform(p, [0.43, 0.44, 0.54, 0.55], [0, 1, 1, 0]),
    useTransform(p, [0.59, 0.6, 0.65, 0.66], [0, 1, 1, 0]),
    useTransform(p, [0.69, 0.7, 0.72, 0.73], [0, 1, 1, 0]),
    useTransform(p, [0.7, 0.71, 0.72, 0.73], [0, 1, 1, 0]),
  ];
  const tvNew = useTransform(p, [0.595, 0.605], [0, 1]);
  const tvOld = useTransform(tvNew, (v) => 1 - v);
  const wave = useTransform(p, [0.6, 0.62, 0.64, 0.66], [0, 1, 0.4, 1]);
  const queued = useTransform(p, [0.43, 0.445], [0, 1]);
  const press = useTransform(p, [0.69, 0.7, 0.72], [0, 1, 0.3]);
  const bar = useTransform(p, [0.705, 0.72], [0.45, 0.9]);
  const flow = useTransform(p, [0.5, 0.75], [0, -260]);
  const flowO = useTransform(p, [0.5, 0.53, 0.72, 0.75], [0, 1, 1, 0]);

  // Zoom out: the whole map collapses into one branch among many.
  const mapS = useTransform(p, [0.73, 0.83], [1, 0.012]);
  const mapO = useTransform(p, [0.79, 0.83], [1, 0]);
  const dotO = useTransform(p, [0.8, 0.82], [0, 1]);
  const field = useTransform(p, [0.81, 0.9], [0, 80]);
  const clip = useMotionTemplate`circle(${field}% at 50% 50%)`;
  const statO = useTransform(p, [0.83, 0.87], [0, 1]);
  const statY = useTransform(p, [0.83, 0.87], [24, 0]);
  const branches = useCount(p, 0.83, 20000);
  const footfall = useCount(p, 0.84, 500000);

  const fs = wide ? 14 : 12;
  const c = W.card;
  const ui = (i: number): ReactNode => {
    // Small interface for each app, in card coordinates.
    if (wide) {
      if (i === 0)
        return (
          <>
            {["10:00", "10:30", "11:00"].map((t, k) => (
              <g key={t}>
                <rect
                  x={14}
                  y={44 + k * 30}
                  width={70}
                  height={22}
                  rx={5}
                  fill="none"
                  stroke={k === 1 ? SNOW : LINE_N}
                />
                <Label
                  x={24}
                  y={59 + k * 30}
                  fs={12}
                  fill={k === 1 ? SNOW : MUTED}
                >
                  {t}
                </Label>
              </g>
            ))}
          </>
        );
      if (i === 1)
        return (
          <>
            <Label x={14} y={58} fs={11}>
              queue
            </Label>
            <Chip text="A-040" x={50} y={86} fs={11} />
            <Chip text="A-041" x={50} y={116} fs={11} />
            <motion.g style={{ opacity: queued }}>
              <rect
                x={100}
                y={74}
                width={84}
                height={56}
                rx={8}
                fill="none"
                stroke={LINE_N}
                strokeDasharray="3 4"
              />
            </motion.g>
          </>
        );
      if (i === 2)
        return (
          <>
            <rect
              x={14}
              y={40}
              width={172}
              height={84}
              rx={6}
              fill="#060B14"
              stroke={LINE_N}
            />
            <motion.g style={{ opacity: tvOld }}>
              <Label x={100} y={88} fs={15} fill={MUTED} anchor="middle">
                A-041 → Counter 1
              </Label>
            </motion.g>
            <motion.g style={{ opacity: tvNew }}>
              <Label
                x={100}
                y={78}
                fs={22}
                fill={AMBER}
                anchor="middle"
                weight={700}
              >
                A-042
              </Label>
              <Label x={100} y={104} fs={14} fill={SNOW} anchor="middle">
                → Counter 3
              </Label>
            </motion.g>
            <motion.g
              style={{ opacity: wave }}
              stroke={SNOW}
              fill="none"
              strokeWidth={1.5}
              strokeLinecap="round"
            >
              <path d="M178 136 q6 -6 0 -12" />
              <path d="M185 140 q10 -10 0 -20" />
            </motion.g>
            <Label x={14} y={142} fs={11}>
              announces each turn
            </Label>
          </>
        );
      if (i === 3)
        return (
          <>
            <Label x={14} y={60} fs={12}>
              Counter 3
            </Label>
            <rect
              x={14}
              y={78}
              width={110}
              height={34}
              rx={8}
              fill="none"
              stroke={SNOW}
            />
            <motion.rect
              x={14}
              y={78}
              width={110}
              height={34}
              rx={8}
              fill={SNOW}
              style={{ opacity: press }}
            />
            <Label
              x={69}
              y={100}
              fs={13}
              fill={SNOW}
              anchor="middle"
              weight={600}
            >
              Call next
            </Label>
          </>
        );
      return (
        <>
          {[0.5, 0.75, 0.4, 0.62].map((h, k) => (
            <rect
              key={k}
              x={16 + k * 30}
              y={132 - h * 80}
              width={18}
              height={h * 80}
              rx={3}
              fill={LINE_N}
            />
          ))}
          <motion.rect
            x={136}
            y={52}
            width={18}
            height={80}
            rx={3}
            fill={SNOW}
            style={{ scaleY: bar, originY: 1 }}
          />
          <Label x={14} y={146} fs={11}>
            branch · district · zone
          </Label>
        </>
      );
    }
    // Tall: one line of interface per app, left of the token slot.
    if (i === 0)
      return (
        <Label x={120} y={41} fs={11}>
          slot 10:30
        </Label>
      );
    if (i === 1)
      return (
        <>
          <Chip text="A-040" x={140} y={37} fs={10} />
          <Chip text="A-041" x={196} y={37} fs={10} />
        </>
      );
    if (i === 2)
      return (
        <>
          <rect
            x={110}
            y={14}
            width={140}
            height={36}
            rx={5}
            fill="#060B14"
            stroke={LINE_N}
          />
          <motion.g style={{ opacity: tvOld }}>
            <Label x={180} y={37} fs={11} fill={MUTED} anchor="middle">
              A-041 → C1
            </Label>
          </motion.g>
          <motion.g style={{ opacity: tvNew }}>
            <Label
              x={180}
              y={37}
              fs={12}
              fill={SNOW}
              anchor="middle"
              weight={600}
            >
              → Counter 3
            </Label>
          </motion.g>
        </>
      );
    if (i === 3)
      return (
        <>
          <rect
            x={120}
            y={18}
            width={86}
            height={28}
            rx={7}
            fill="none"
            stroke={SNOW}
          />
          <motion.rect
            x={120}
            y={18}
            width={86}
            height={28}
            rx={7}
            fill={SNOW}
            style={{ opacity: press }}
          />
          <Label
            x={163}
            y={36}
            fs={11}
            fill={SNOW}
            anchor="middle"
            weight={600}
          >
            Call next
          </Label>
        </>
      );
    return (
      <>
        {[0.45, 0.8, 0.55].map((h, k) => (
          <rect
            key={k}
            x={130 + k * 16}
            y={48 - h * 30}
            width={10}
            height={h * 30}
            rx={2}
            fill={LINE_N}
          />
        ))}
        <motion.rect
          x={178}
          y={18}
          width={10}
          height={30}
          rx={2}
          fill={SNOW}
          style={{ scaleY: bar, originY: 1 }}
        />
      </>
    );
  };

  return (
    <div className="absolute inset-0">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          clipPath: clip,
          backgroundImage:
            "radial-gradient(rgba(232,238,247,0.5) 1.1px, transparent 1.5px)",
          backgroundSize: wide ? "11px 11px" : "9px 9px",
          backgroundPosition: "center",
        }}
      />
      <motion.div
        className="absolute inset-0"
        style={{ scale: mapS, opacity: mapO }}
      >
        <Svg wide={wide}>
          {wide ? (
            <>
              <Wire
                p={p}
                a={0.2}
                b={0.32}
                d={`M40 ${busY} H1160`}
                stroke={LINE_N}
                width={2}
              />
              {r.map(([x], i) => (
                <Wire
                  key={x}
                  p={p}
                  a={0.24 + i * 0.015}
                  b={0.3 + i * 0.015}
                  d={`M${x} 230 V${busY}`}
                  stroke={LINE_N}
                />
              ))}
              <motion.path
                d={`M40 ${busY} H1160`}
                stroke={SNOW}
                strokeWidth={2}
                strokeDasharray="2 24"
                strokeLinecap="round"
                fill="none"
                style={{ strokeDashoffset: flow, opacity: flowO }}
              />
              <motion.g style={{ opacity: bus }}>
                <Label x={40} y={busY + 34} fs={13}>
                  Kafka · sockets
                </Label>
                <Label x={1160} y={busY + 34} fs={13} anchor="end">
                  real-time token events
                </Label>
              </motion.g>
            </>
          ) : (
            <>
              <Wire
                p={p}
                a={0.2}
                b={0.32}
                d={`M${busX} 20 V400`}
                stroke={LINE_N}
                width={2}
              />
              <motion.path
                d={`M${busX} 20 V400`}
                stroke={SNOW}
                strokeWidth={2}
                strokeDasharray="2 18"
                strokeLinecap="round"
                fill="none"
                style={{ strokeDashoffset: flow, opacity: flowO }}
              />
            </>
          )}
          {APPS.map((name, i) => (
            <Card
              key={name}
              x={W.xs[i]}
              y={wide ? W.y : 16 + i * 80}
              w={c.w}
              h={c.h}
              name={name}
              show={show[i]}
              lit={lit[i]}
              fs={wide ? 14 : 12}
            >
              {ui(i)}
              {!wide && (
                <rect
                  x={244}
                  y={12}
                  width={52}
                  height={38}
                  rx={6}
                  fill="none"
                  stroke={LINE_N}
                  strokeDasharray="3 4"
                />
              )}
            </Card>
          ))}
          <Chip
            text="A-042"
            x={tx}
            y={ty}
            fs={fs}
            tone="amber"
            opacity={tO}
            scale={tS}
          />
        </Svg>
      </motion.div>
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -ml-[6px] -mt-[6px] w-3 h-3 rounded-full bg-amber shadow-[0_0_0_6px_rgba(255,181,71,0.2)]"
        style={{ opacity: dotO }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 ml-4 -mt-[9px] mono text-[12px] text-amber bg-night/80 px-1.5 rounded"
        style={{ opacity: dotO }}
      >
        one branch
      </motion.div>
      <motion.div
        style={{ opacity: statO, y: statY }}
        className="absolute inset-x-0 bottom-0 lg:bottom-4 flex flex-wrap gap-x-10 gap-y-3 lg:gap-x-16 px-1"
      >
        {[
          [branches, "branches"],
          [footfall, "daily footfall"],
        ].map(([v, label]) => (
          <div key={label as string} className="bg-night/80 rounded-lg pr-3">
            <motion.div className="font-display wide-cut font-extrabold text-[40px] sm:text-[52px] lg:text-[clamp(48px,5.2vw,96px)] leading-none tracking-[-0.03em]">
              {v as MotionValue<string>}
            </motion.div>
            <div className="mono text-[12px] lg:text-[13px] text-muted mt-2">
              {label as string}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

/** Stage 05: the queue apps move build → deploy → live, then shipping and staged rollout on GCP. */
export function DevOps({ p: scroll, wide }: SceneProps) {
  // Beats (4): .13 .3275 .525 .7225 .92. The first two belong to the queue rows.
  const p = useTransform(scroll, [0.13, 0.5], [0.13, 0.92]);
  const rowsO = useTransform(scroll, [0.5, 0.525], [1, 0]);
  const shipO = useTransform(scroll, [0.515, 0.54], [0, 1]);
  const cols = wide ? [300, 520, 740] : [150, 222, 294];
  const rowY = (i: number) => (wide ? 130 + i * 82 : 92 + i * 66);
  const headO = useTransform(p, [0.14, 0.18], [0, 1]);
  const beatPath = (y: number, x0: number, x1: number) => {
    let d = `M${x0} ${y}`;
    const step = wide ? 64 : 40;
    for (let x = x0; x + step <= x1; x += step) {
      const a = wide ? 22 : 14;
      d += ` L${x + step * 0.35} ${y} L${x + step * 0.45} ${y - a} L${x + step * 0.55} ${y + a * 0.6} L${x + step * 0.65} ${y} L${x + step} ${y}`;
    }
    return d;
  };
  const gridO = useTransform(p, wide ? [2, 3] : [0.6, 0.66], [1, 0.12]);
  return (
    <Svg wide={wide}>
      <motion.g style={{ opacity: rowsO }}>
        <motion.g style={{ opacity: headO }}>
          {["build", "deploy", "live"].map((t, k) => (
            <Label
              key={t}
              x={cols[k]}
              y={wide ? 70 : 48}
              fs={wide ? 14 : 12}
              anchor="middle"
              fill={k === 2 ? SNOW : MUTED}
            >
              {t}
            </Label>
          ))}
        </motion.g>
        <motion.g style={{ opacity: gridO }}>
          {cols.map((x) => (
            <line
              key={x}
              x1={x}
              x2={x}
              y1={wide ? 90 : 62}
              y2={wide ? 490 : 400}
              stroke={LINE_N}
              strokeDasharray="2 6"
            />
          ))}
        </motion.g>
        {APPS.map((name, i) => (
          <DevRow
            key={name}
            p={p}
            i={i}
            name={name}
            y={rowY(i)}
            cols={cols}
            wide={wide}
            path={beatPath(
              rowY(i) + (wide ? 0 : 0),
              wide ? 820 : 110,
              wide ? 1170 : 350,
            )}
          />
        ))}
      </motion.g>
      <motion.g style={{ opacity: shipO }}>
        <Ship p={scroll} wide={wide} />
      </motion.g>
    </Svg>
  );
}
DevOps.frames = [0.3, 0.5, 0.72, 1];

function Ship({ p, wide }: SceneProps) {
  const harden = useTransform(p, [0.62, 0.66], [0, 1]);
  const stages = useTransform(p, [0.73, 0.75], [0, 1]);
  const fs = wide ? 15 : 11;
  const steps: [string, number, number][] = [
    "code",
    "container",
    "Cloud Run",
    "live",
  ].map((t, i) => (wide ? [t, 130 + i * 300, 150] : [t, 92, 46 + i * 56]));
  const guards: [string, number, number][] = [
    "Secret Manager",
    "least-privilege IAM",
    "error alerts",
  ].map((t, i) => (wide ? [t, 430 + i * 300, 250] : [t, 262, 102 + i * 56]));
  const rings: [string, number, number][] = wide
    ? [
        ["one test group", 220, 22],
        ["check and tune", 580, 36],
        ["whole organization", 960, 54],
      ]
    : [
        ["test group", 62, 16],
        ["check, tune", 172, 26],
        ["everyone", 292, 38],
      ];
  const ry = wide ? 410 : 330;
  return (
    <>
      <Label x={wide ? 40 : 12} y={wide ? 70 : 14} fs={wide ? 14 : 11}>
        shipping on Google Cloud
      </Label>
      <Wire
        p={p}
        a={0.54}
        b={0.63}
        d={wide ? "M130 150 H1030" : "M92 46 V214"}
        stroke={LINE_N}
        width={2}
      />
      {steps.map(([t, x, y], i) => (
        <Chip
          key={t}
          text={t}
          x={x}
          y={y}
          fs={fs}
          width={wide ? 150 : 100}
          tone={i === 3 ? "solid" : "line"}
        />
      ))}
      <motion.g style={{ opacity: harden }}>
        {guards.map(([t, x, y]) => (
          <Chip key={t} text={t} x={x} y={y} fs={fs} tone="cobalt" />
        ))}
      </motion.g>
      <motion.g style={{ opacity: stages }}>
        <Label x={wide ? 40 : 12} y={wide ? 330 : 268} fs={wide ? 14 : 11}>
          staged rollout
        </Label>
      </motion.g>
      <Wire
        p={p}
        a={0.75}
        b={0.86}
        d={`M${rings[0][1]} ${ry} H${rings[2][1]}`}
        stroke={LINE_N}
        width={2}
      />
      {rings.map(([t, x, r], i) => (
        <Ring
          key={t}
          p={p}
          a={0.74 + i * 0.05}
          x={x}
          y={ry}
          r={r}
          text={t}
          fs={wide ? 14 : 11}
          below={wide ? 82 : 58}
        />
      ))}
    </>
  );
}
function Ring({
  p,
  a,
  x,
  y,
  r,
  text,
  fs,
  below,
}: {
  p: MotionValue<number>;
  a: number;
  x: number;
  y: number;
  r: number;
  text: string;
  fs: number;
  below: number;
}) {
  const o = useTransform(p, [a, a + 0.03], [0, 1]);
  const sc = useTransform(p, [a, a + 0.04], [0.4, 1]);
  return (
    <motion.g style={{ opacity: o }}>
      <g transform={`translate(${x} ${y})`}>
        <motion.circle
          r={r}
          fill={PANEL_N}
          stroke={SNOW}
          strokeWidth={1.6}
          style={{ scale: sc }}
        />
        <circle r={5} fill={AMBER} />
      </g>
      <Label x={x} y={y + below} fs={fs} anchor="middle" fill={SNOW}>
        {text}
      </Label>
    </motion.g>
  );
}

function DevRow({
  p,
  i,
  name,
  y,
  cols,
  wide,
  path,
}: {
  p: MotionValue<number>;
  i: number;
  name: string;
  y: number;
  cols: number[];
  wide: boolean;
  path: string;
}) {
  const a = 0.2 + i * 0.045;
  const x = useTransform(
    p,
    [a, a + 0.06, a + 0.1, a + 0.16],
    [cols[0], cols[1], cols[1], cols[2]],
  );
  const o = useTransform(p, [0.13 + i * 0.008, 0.16 + i * 0.008], [0, 1]); // rows wait at "build"
  const live = useTransform(p, [a + 0.15, a + 0.17], [0, 1]);
  const chipO = useTransform(p, wide ? [2, 3] : [0.6, 0.66], [1, 0]);
  const trail = useTransform(x, [cols[0], cols[2]], [0, 1]);
  const fs = wide ? 13 : 11;
  return (
    <motion.g style={{ opacity: o }}>
      <Label
        x={wide ? 40 : 10}
        y={y + fs * 0.35}
        fs={wide ? 15 : 12}
        fill={SNOW}
      >
        {name}
      </Label>
      <motion.g style={{ opacity: chipO }}>
        {cols.map((cx) => (
          <circle key={cx} cx={cx} cy={y} r={3} fill={LINE_N} />
        ))}
        <motion.rect
          x={cols[0]}
          y={y - 1}
          width={cols[2] - cols[0]}
          height={2}
          fill={SNOW}
          style={{ scaleX: trail, originX: 0 }}
        />
        <Chip
          text={wide ? "release" : "●"}
          x={x}
          y={y}
          fs={fs}
          width={wide ? 110 : 26}
        />
      </motion.g>
      <motion.circle
        cx={wide ? 800 : 104}
        cy={y}
        r={4}
        fill={AMBER}
        style={{ opacity: live }}
      />
      <Wire p={p} a={a + 0.17} b={0.86} d={path} stroke={SNOW} width={1.6} />
    </motion.g>
  );
}
