import { motion, useTransform, type MotionValue } from "framer-motion";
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
  cw,
  type SceneProps,
} from "../kit";

// Beats (4): .13 .3275 .525 .7225 .92
const SUITE: [string, string][] = [
  [
    "Detection engine",
    "Presidio and spaCy, 59 added ID recognizers for 18 countries",
  ],
  [
    "Masker",
    "AI chat for OpenAI, Anthropic and Gemini; values restored in replies",
  ],
  ["Protector", "Chrome extension and macOS / Windows desktop agent"],
  ["AI Discovery", "Inventory of AI tools in use, from a catalog of 26"],
  ["Redactor", "Permanent removal from PDFs and images, with OCR"],
  ["Encryptor", "AES-256-GCM sharing with one-time download"],
  ["Governor", "Policy, seats, risk dashboard, SOC 2 / ISO 27001 evidence"],
  ["Licensing server", "Licenses bought and managed per seat"],
];

type Seg = { text: string; x: number; at: number }; // at = index of its first character in the line

/** Types a line made of segments; returns the shared character count so other parts can follow it. */
function useTyping(
  p: MotionValue<number>,
  a: number,
  b: number,
  length: number,
) {
  return useTransform(p, [a, b], [0, length]);
}
function TypedSeg({
  n,
  seg,
  y,
  fs,
  fill,
  weight = 500,
}: {
  n: MotionValue<number>;
  seg: Seg;
  y: number;
  fs: number;
  fill: string;
  weight?: number;
}) {
  const shown = useTransform(n, (v) =>
    seg.text.slice(0, Math.max(0, Math.round(v) - seg.at)),
  );
  return (
    <motion.text
      className="mono"
      x={seg.x}
      y={y}
      fontSize={fs}
      fill={fill}
      fontWeight={weight}
      style={{ whiteSpace: "pre" }}
    >
      {shown}
    </motion.text>
  );
}

/** A sensitive value: typed plain, flagged amber, then folded into a cobalt placeholder (or the reverse). */
function Swap({
  p,
  n,
  seg,
  ph,
  y,
  fs,
  flag,
  fold,
  reverse = false,
}: {
  p: MotionValue<number>;
  n: MotionValue<number>;
  seg: Seg; // the real value
  ph: string; // placeholder
  y: number;
  fs: number;
  flag: number; // p when the value turns amber
  fold: number; // p when it folds into the placeholder
  reverse?: boolean; // reply: placeholder first, then the real value comes back
}) {
  const c = cw(fs);
  const real = { w: seg.text.length * c, h: fs * 1.25 };
  const phw = ph.length * c;
  const flagO = useTransform(
    p,
    reverse
      ? [fold + 0.01, fold + 0.025, fold + 0.06, fold + 0.08]
      : [flag, flag + 0.02],
    reverse ? [0, 1, 1, 0] : [0, 1],
  );
  const realO = useTransform(p, [fold, fold + 0.03], reverse ? [0, 1] : [1, 0]);
  const realS = useTransform(
    p,
    [fold, fold + 0.03],
    reverse ? [0.2, 1] : [1, 0.2],
  );
  const phO = useTransform(
    p,
    [fold + 0.005, fold + 0.035],
    reverse ? [1, 0] : [0, 1],
  );
  const phS = useTransform(
    p,
    [fold + 0.005, fold + 0.035],
    reverse ? [1, 0.3] : [0.3, 1],
  );
  const plainO = useTransform(flagO, (v) => 1 - v);
  const typedO = useTransform(n, [seg.at, seg.at + 0.5], [0, 1]); // nothing shows before typing reaches it
  const phTyped = { ...seg, text: ph };
  return (
    <>
      <motion.g style={{ opacity: realO, scaleX: realS, originX: 0 }}>
        <motion.g style={{ opacity: reverse ? 1 : plainO }}>
          <TypedSeg n={n} seg={seg} y={y} fs={fs} fill={SNOW} />
        </motion.g>
        <motion.g style={{ opacity: flagO }}>
          <rect
            x={seg.x - 4}
            y={y - fs * 0.92}
            width={real.w + 8}
            height={real.h}
            rx={4}
            fill="rgba(255,181,71,0.16)"
            stroke={AMBER}
          />
          <text
            className="mono"
            x={seg.x}
            y={y}
            fontSize={fs}
            fill={AMBER}
            fontWeight={600}
            style={{ whiteSpace: "pre" }}
          >
            {seg.text}
          </text>
        </motion.g>
      </motion.g>
      <motion.g style={{ opacity: typedO }}>
        <motion.g style={{ opacity: phO, scaleX: phS, originX: 0 }}>
          <rect
            x={seg.x - 4}
            y={y - fs * 0.92}
            width={phw + 8}
            height={real.h}
            rx={4}
            fill="rgba(91,140,255,0.16)"
            stroke={COBALT}
          />
          {reverse ? (
            <TypedSeg
              n={n}
              seg={phTyped}
              y={y}
              fs={fs}
              fill="#BFD0FF"
              weight={600}
            />
          ) : (
            <text
              className="mono"
              x={seg.x}
              y={y}
              fontSize={fs}
              fill="#BFD0FF"
              fontWeight={600}
              style={{ whiteSpace: "pre" }}
            >
              {ph}
            </text>
          )}
        </motion.g>
      </motion.g>
    </>
  );
}

export function AISecurity({ p, wide }: SceneProps) {
  const fs = wide ? 24 : 15;
  const c = cw(fs);
  const L = wide
    ? {
        prompt: { x: 20, y: 30, w: 560, h: 170 },
        x0: 44,
        l1: 118,
        l2: 162,
        gate: { x: 640, y: 50, w: 150, h: 130 },
        prov: [55, 115, 175].map((y) => ({ x: 1060, y })),
        reply: { x: 20, y: 300, w: 560, h: 160 },
        r1: 388,
        r2: 430,
      }
    : {
        prompt: { x: 0, y: 0, w: 360, h: 112 },
        x0: 14,
        l1: 58,
        l2: 90,
        gate: { x: 40, y: 134, w: 280, h: 34 },
        prov: [62, 180, 298].map((x) => ({ x, y: 216 })),
        reply: { x: 0, y: 256, w: 360, h: 112 },
        r1: 314,
        r2: 346,
      };
  const x0 = L.x0;
  const seg = (text: string, at: number): Seg => ({ text, at, x: x0 + at * c });

  // Prompt: "Write to Priya Sharma about / her refund. PAN: ABCDE1234F"
  const n1 = useTyping(p, 0.15, 0.21, 27);
  const n2 = useTyping(p, 0.21, 0.27, 27);
  const caretX = useTransform(
    p,
    [0.15, 0.21, 0.2101, 0.27],
    [x0, x0 + 27 * c, x0, x0 + 27 * c],
  );
  const caretY = useTransform(p, [0.21, 0.2101], [L.l1, L.l2]);
  const caretO = useTransform(p, [0.145, 0.15, 0.29, 0.3], [0, 1, 1, 0]);
  const caretYTop = useTransform(caretY, (v) => v - fs * 0.85);
  const shift1 = useTransform(p, [0.44, 0.475], [0, -2 * c]); // "about" slides left once the name is shorter

  // Reply: "Dear <PERSON_1>, your refund / is on its way." then the name comes back.
  const rn1 = useTyping(p, 0.6, 0.645, 28);
  const rn2 = useTyping(p, 0.645, 0.665, 14);
  const rshift = useTransform(p, [0.68, 0.71], [0, 2 * c]);

  const panelO = useTransform(p, [0.13, 0.16], [0, 1]);
  const gateO = useTransform(p, [0.3, 0.33], [0, 1]);
  const scanX = useTransform(
    p,
    [0.34, 0.4],
    [L.prompt.x, L.prompt.x + L.prompt.w],
  );
  const scanO = useTransform(p, [0.335, 0.345, 0.395, 0.405], [0, 1, 1, 0]);
  const provO = useTransform(p, [0.5, 0.53], [0, 1]);
  const provLit = useTransform(p, [0.565, 0.585], [0, 1]);
  const replyO = useTransform(p, [0.57, 0.6], [0, 1]);
  const flowO = useTransform(p, [0.72, 0.76], [1, 0.08]);
  const flowS = useTransform(p, [0.72, 0.76], [1, 0.97]);

  // Masked prompt travels gate → each provider; the reply travels back.
  const g = L.gate;
  const gx = wide ? g.x + g.w : g.x + g.w / 2;
  const gy = wide ? g.y + g.h / 2 : g.y + g.h;
  const out = L.prov.map((pv) => ({
    x: useTransform(p, [0.53, 0.565], [gx, wide ? pv.x - 90 : pv.x]),
    y: useTransform(p, [0.53, 0.565], [gy, wide ? pv.y : pv.y - 14]),
  }));
  const dotO = useTransform(p, [0.525, 0.535, 0.56, 0.57], [0, 1, 1, 0]);
  const back = wide
    ? {
        x: useTransform(p, [0.585, 0.6, 0.615], [1060, 1060, 580]),
        y: useTransform(p, [0.585, 0.6, 0.615], [205, 375, 375]),
      }
    : {
        x: useTransform(p, [0.585, 0.615], [180, 180]),
        y: useTransform(p, [0.585, 0.615], [230, 256]),
      };
  const backO = useTransform(p, [0.58, 0.59, 0.61, 0.62], [0, 1, 1, 0]);

  const pr = L.prompt;
  const rp = L.reply;
  return (
    <div className="absolute inset-0">
      <motion.div
        className="absolute inset-0"
        style={{ opacity: flowO, scale: flowS }}
      >
        <Svg wide={wide}>
          {/* prompt */}
          <motion.g style={{ opacity: panelO }}>
            <rect
              x={pr.x}
              y={pr.y}
              width={pr.w}
              height={pr.h}
              rx={14}
              fill={PANEL_N}
              stroke={LINE_N}
            />
            <Label x={x0} y={pr.y + (wide ? 32 : 22)} fs={wide ? 13 : 11}>
              prompt
            </Label>
          </motion.g>
          <TypedSeg
            n={n1}
            seg={seg("Write to", 0)}
            y={L.l1}
            fs={fs}
            fill={SNOW}
          />
          <Swap
            p={p}
            n={n1}
            seg={seg("Priya Sharma", 9)}
            ph="<PERSON_1>"
            y={L.l1}
            fs={fs}
            flag={0.38}
            fold={0.44}
          />
          <motion.g style={{ x: shift1 }}>
            <TypedSeg
              n={n1}
              seg={seg("about", 22)}
              y={L.l1}
              fs={fs}
              fill={SNOW}
            />
          </motion.g>
          <TypedSeg
            n={n2}
            seg={seg("her refund. PAN:", 0)}
            y={L.l2}
            fs={fs}
            fill={SNOW}
          />
          <Swap
            p={p}
            n={n2}
            seg={seg("ABCDE1234F", 17)}
            ph="<IN_PAN_1>"
            y={L.l2}
            fs={fs}
            flag={0.395}
            fold={0.455}
          />
          <motion.rect
            width={fs * 0.55}
            height={fs * 1.05}
            fill={AMBER}
            style={{ x: caretX, y: caretYTop, opacity: caretO }}
          />
          <motion.rect
            y={pr.y + 8}
            width={2}
            height={pr.h - 16}
            fill={SNOW}
            style={{ x: scanX, opacity: scanO }}
          />

          {/* detection engine */}
          <motion.g style={{ opacity: gateO }}>
            {wide ? (
              <>
                <path
                  d={`M${pr.x + pr.w} ${g.y + g.h / 2} H${g.x}`}
                  stroke={LINE_N}
                  strokeWidth={1.5}
                />
                <rect
                  x={g.x}
                  y={g.y}
                  width={g.w}
                  height={g.h}
                  rx={12}
                  fill={PANEL_N}
                  stroke={SNOW}
                />
                <Label
                  x={g.x + g.w / 2}
                  y={g.y + 54}
                  fs={16}
                  fill={SNOW}
                  anchor="middle"
                  weight={600}
                >
                  detection
                </Label>
                <Label
                  x={g.x + g.w / 2}
                  y={g.y + 76}
                  fs={16}
                  fill={SNOW}
                  anchor="middle"
                  weight={600}
                >
                  engine
                </Label>
                <Label x={g.x + g.w / 2} y={g.y + 104} fs={12} anchor="middle">
                  Presidio · spaCy
                </Label>
              </>
            ) : (
              <>
                <path
                  d={`M180 ${pr.y + pr.h} V${g.y}`}
                  stroke={LINE_N}
                  strokeWidth={1.5}
                />
                <rect
                  x={g.x}
                  y={g.y}
                  width={g.w}
                  height={g.h}
                  rx={8}
                  fill={PANEL_N}
                  stroke={SNOW}
                />
                <Label
                  x={180}
                  y={g.y + 21}
                  fs={11}
                  fill={SNOW}
                  anchor="middle"
                  weight={600}
                >
                  detection engine · Presidio, spaCy
                </Label>
              </>
            )}
          </motion.g>

          {/* providers */}
          {L.prov.map((pv, i) => (
            <Wire
              key={i}
              p={p}
              a={0.5}
              b={0.53}
              d={
                wide
                  ? `M${gx} ${gy} C${gx + 90} ${gy} ${pv.x - 180} ${pv.y} ${pv.x - 90} ${pv.y}`
                  : `M180 ${gy} C180 ${gy + 22} ${pv.x} ${pv.y - 36} ${pv.x} ${pv.y - 14}`
              }
              stroke={LINE_N}
            />
          ))}
          <motion.g style={{ opacity: provO }}>
            {["OpenAI", "Anthropic", "Gemini"].map((name, i) => (
              <Chip
                key={name}
                text={name}
                x={L.prov[i].x}
                y={L.prov[i].y}
                fs={wide ? 16 : 12}
                width={wide ? 180 : undefined}
              />
            ))}
          </motion.g>
          <motion.g style={{ opacity: provLit }}>
            {["OpenAI", "Anthropic", "Gemini"].map((name, i) => (
              <Chip
                key={name}
                text={name}
                x={L.prov[i].x}
                y={L.prov[i].y}
                fs={wide ? 16 : 12}
                width={wide ? 180 : undefined}
                tone="cobalt"
              />
            ))}
            {wide && (
              <Label x={1060} y={232} fs={12} anchor="middle">
                sees placeholders only
              </Label>
            )}
          </motion.g>
          {out.map((o, i) => (
            <motion.circle
              key={i}
              r={wide ? 6 : 4.5}
              fill={COBALT}
              style={{ x: o.x, y: o.y, opacity: dotO }}
            />
          ))}

          {/* reply */}
          <Wire
            p={p}
            a={0.57}
            b={0.6}
            d={wide ? "M1060 205 V375 H580" : `M180 230 V${rp.y}`}
            stroke={LINE_N}
          />
          <motion.circle
            r={wide ? 6 : 4.5}
            fill={COBALT}
            style={{ x: back.x, y: back.y, opacity: backO }}
          />
          <motion.g style={{ opacity: replyO }}>
            <rect
              x={rp.x}
              y={rp.y}
              width={rp.w}
              height={rp.h}
              rx={14}
              fill={PANEL_N}
              stroke={LINE_N}
            />
            <Label x={x0} y={rp.y + (wide ? 32 : 22)} fs={wide ? 13 : 11}>
              reply
            </Label>
          </motion.g>
          <TypedSeg n={rn1} seg={seg("Dear", 0)} y={L.r1} fs={fs} fill={SNOW} />
          <Swap
            p={p}
            n={rn1}
            seg={seg("Priya Sharma", 5)}
            ph="<PERSON_1>"
            y={L.r1}
            fs={fs}
            flag={0.68}
            fold={0.68}
            reverse
          />
          <motion.g style={{ x: rshift }}>
            <TypedSeg
              n={rn1}
              seg={seg(", your refund", 15)}
              y={L.r1}
              fs={fs}
              fill={SNOW}
            />
          </motion.g>
          <TypedSeg
            n={rn2}
            seg={seg("is on its way.", 0)}
            y={L.r2}
            fs={fs}
            fill={SNOW}
          />
        </Svg>
      </motion.div>
      <Suite p={p} wide={wide} />
    </div>
  );
}

function Suite({ p, wide }: SceneProps) {
  return (
    <ul
      className={`absolute inset-0 grid gap-2 lg:gap-3 ${wide ? "grid-cols-4 grid-rows-2" : "grid-cols-2 grid-rows-4"}`}
      aria-label="SecurePledge suite"
    >
      {SUITE.map(([name, line], i) => (
        <SuiteCard key={name} p={p} i={i} name={name} line={line} />
      ))}
    </ul>
  );
}

function SuiteCard({
  p,
  i,
  name,
  line,
}: {
  p: MotionValue<number>;
  i: number;
  name: string;
  line: string;
}) {
  const a = 0.74 + i * 0.012;
  const o = useTransform(p, [a, a + 0.03], [0, 1]);
  const y = useTransform(p, [a, a + 0.03], [18, 0]);
  return (
    <motion.li
      style={{ opacity: o, y }}
      className="rounded-xl border border-snow/12 bg-[#111D31]/95 px-3 py-2.5 lg:p-5 flex flex-col justify-end lg:justify-between gap-2 min-h-0 overflow-hidden"
    >
      <span className="hidden lg:block mono text-[12px] text-muted">
        {String(i + 1).padStart(2, "0")}
      </span>
      <span>
        <span className="block font-display text-[15px] sm:text-[17px] lg:text-[clamp(17px,1.5vw,24px)] font-semibold leading-tight tracking-[-0.01em]">
          {name}
        </span>
        <span className="block mt-1 lg:mt-2 text-[12px] sm:text-[13px] lg:text-[clamp(14px,1.05vw,17px)] leading-[1.35] text-snow/65">
          {line}
        </span>
      </span>
    </motion.li>
  );
}
