import { useMemo, type ComponentType, type RefObject } from "react";
import {
  motion,
  motionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { beatWindow, type Stage } from "../data/timeline";
import type { SceneProps } from "./kit";

type Props = {
  stage: Stage;
  Scene: ComponentType<SceneProps>;
  sectionRef: RefObject<HTMLElement | null>;
  wide: boolean;
  reduced: boolean;
};

/** A scene may name the moments its reduced-motion storyboard should freeze at. */
type StoryboardScene = ComponentType<SceneProps> & { frames?: number[] };

const GLIDE = { stiffness: 70, damping: 24, restDelta: 0.0005 };
const eraLine = (s: Stage) => (s.years ? `${s.era}, ${s.years}` : s.era);

export default function StageFrame({
  stage,
  Scene,
  sectionRef,
  wide,
  reduced,
}: Props) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  // Glide between scroll steps, so a mouse wheel does not make the scenes jump.
  const p = useSpring(scrollYProgress, GLIDE);
  const ground = stage.theme === "night" ? "ground-night" : "ground-paper";

  if (reduced)
    return (
      <StaticStage
        stage={stage}
        Scene={Scene}
        sectionRef={sectionRef}
        wide={wide}
        ground={ground}
      />
    );

  return (
    <section
      ref={sectionRef}
      id={stage.id}
      aria-labelledby={`${stage.id}-title`}
      className={`relative ${ground}`}
      style={{ height: `${stage.screens * 100}svh` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <Frame p={p} stage={stage} Scene={Scene} wide={wide} />
        {INTRO !== "slide" && (
          <TitleCard p={p} stage={stage} sectionRef={sectionRef} />
        )}
      </div>
    </section>
  );
}

// Trial: /design?intro=type or ?intro=slide. Delete the unchosen options once one is picked.
const INTRO =
  new URLSearchParams(window.location.search).get("intro") ?? "reveal";

/** Between stages: the title rises out of a mask ("reveal") or types itself ("type"). */
function TitleCard({
  p,
  stage,
  sectionRef,
}: {
  p: MotionValue<number>;
  stage: Stage;
  sectionRef: RefObject<HTMLElement | null>;
}) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start start"],
  });
  const enter = useSpring(scrollYProgress, GLIDE);
  const rise = useTransform(enter, [0.35, 0.95], ["110%", "0%"]);
  const line = useTransform(enter, [0.6, 1], [0, 1]);
  const count = useTransform(enter, [0.4, 1], [0, stage.title.length]);
  const typed = useTransform(count, (v) => stage.title.slice(0, Math.round(v)));
  const o = useTransform(p, [0.04, 0.08], [1, 0]);
  const y = useTransform(p, [0.04, 0.08], [0, -40]);
  const title =
    "font-display font-bold tracking-[-0.03em] leading-[1.04] text-[clamp(40px,8vw,112px)]";
  return (
    <motion.div
      style={{ opacity: o, y }}
      className="absolute inset-0 flex flex-col items-start justify-center gap-5 px-6 sm:px-10 lg:pl-[164px] pointer-events-none"
      aria-hidden="true"
    >
      <span className="flex items-center gap-3 mono text-[13px] lg:text-[15px]">
        <span className="bg-amber text-ink font-semibold px-2.5 py-1 rounded-md">
          {stage.n}
        </span>
        <span className="text-muted">{eraLine(stage)}</span>
      </span>
      {INTRO === "type" ? (
        <span className={title}>
          <motion.span>{typed}</motion.span>
          <span className="caret-blink inline-block w-[0.09em] h-[0.85em] ml-2 bg-amber rounded-[2px]" />
        </span>
      ) : (
        <>
          <span className="block overflow-hidden pb-2">
            <motion.span style={{ y: rise }} className={`block ${title}`}>
              {stage.title}
            </motion.span>
          </span>
          <motion.span
            style={{ scaleX: line, originX: 0 }}
            className="block h-[3px] w-[min(520px,70%)] bg-amber"
          />
        </>
      )}
    </motion.div>
  );
}

function Frame({
  p,
  stage,
  Scene,
  wide,
}: {
  p: MotionValue<number>;
  stage: Stage;
  Scene: ComponentType<SceneProps>;
  wide: boolean;
}) {
  const o = useTransform(p, [0.05, 0.1, 0.95, 1], [0, 1, 1, 0.35]);
  const s = useTransform(p, [0.95, 1], [1, 0.965]);
  const headO = useTransform(p, [0.07, 0.1], [0, 1]);
  const headX = useTransform(p, [0.07, 0.1], [-12, 0]);
  // Scenes and beats are timed from 0.13; start them at 0.17 (first beat and first shapes already showing)
  // the moment the frame fades in, so the title-card hand-off never leaves an empty screen.
  const sp = useTransform(p, [0.06, 1], [0.17, 1]);
  return (
    <motion.div
      style={{ opacity: INTRO === "slide" ? 1 : o, scale: s }}
      className="absolute inset-0 flex flex-col pt-[60px] pb-4 px-5 sm:px-8 lg:pt-9 lg:pb-9 lg:pl-[164px] lg:pr-14"
    >
      <motion.header
        style={INTRO === "slide" ? undefined : { opacity: headO, x: headX }}
        className="flex items-baseline gap-3 lg:gap-5 shrink-0"
      >
        <span className="font-display wide-cut font-extrabold text-[30px] lg:text-[44px] leading-none tracking-[-0.03em]">
          {stage.n}
        </span>
        <h2
          id={`${stage.id}-title`}
          className="font-display text-[20px] lg:text-[30px] font-semibold tracking-[-0.015em] leading-none whitespace-nowrap"
        >
          {stage.title}
        </h2>
        <span className="mono ml-auto min-w-0 truncate text-[11px] sm:text-[12px] lg:text-[13px] text-muted">
          {wide ? eraLine(stage) : stage.years || stage.era}
        </span>
      </motion.header>

      <div className="relative flex-1 min-h-0 mt-3 lg:mt-6">
        <Scene p={sp} wide={wide} />
      </div>

      <div className="relative shrink-0 h-[30svh] max-h-[220px] min-h-[160px] lg:h-[24svh] lg:max-h-[230px] lg:min-h-[150px] mt-3 lg:mt-6 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:items-start">
        <div className="relative h-full">
          {stage.beats.map((text, i) => (
            <Beat key={i} p={sp} i={i} n={stage.beats.length} text={text} />
          ))}
        </div>
        {wide && (
          <div className="flex flex-col items-end gap-4 h-full">
            {stage.image && (
              <img
                src={stage.image.src}
                alt={stage.image.alt}
                className="h-28 rounded-md object-cover"
              />
            )}
            <ul className="flex flex-wrap justify-end gap-2" aria-label="Tools">
              {stage.tools.map((t) => (
                <li
                  key={t}
                  className="mono text-[12px] px-2.5 py-1 rounded-[5px] border border-current/15 text-muted"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function Beat({
  p,
  i,
  n,
  text,
}: {
  p: MotionValue<number>;
  i: number;
  n: number;
  text: string;
}) {
  const [a, b] = beatWindow(n, i);
  const last = i === n - 1;
  // Hand-offs do not overlap: the outgoing beat is gone at b, the next one starts at b.
  const t = last ? [a, a + 0.025] : [a, a + 0.025, b - 0.025, b];
  const o = useTransform(p, t, last ? [0, 1] : [0, 1, 1, 0]);
  const y = useTransform(p, t, last ? [24, 0] : [24, 0, 0, -24]);
  return (
    <motion.p
      style={{ opacity: o, y }}
      className="absolute inset-x-0 top-0 font-display text-[17px] sm:text-[20px] lg:text-[clamp(19px,1.55vw,26px)] leading-[1.42] font-[450] tracking-[-0.005em] max-w-[40ch]"
    >
      <span className="mono text-[11px] lg:text-[12px] text-muted align-[0.25em] mr-2.5">
        {i + 1}/{n}
      </span>
      {text}
    </motion.p>
  );
}

/** Reduced motion: nothing pinned; one finished frame per beat, like a storyboard. */
function StaticStage({
  stage,
  Scene,
  sectionRef,
  wide,
  ground,
}: {
  stage: Stage;
  Scene: ComponentType<SceneProps>;
  sectionRef: RefObject<HTMLElement | null>;
  wide: boolean;
  ground: string;
}) {
  const frames = useMemo(
    () =>
      stage.beats.map((_, i) =>
        motionValue(
          (Scene as StoryboardScene).frames?.[i] ??
            (i === stage.beats.length - 1
              ? 1
              : beatWindow(stage.beats.length, i)[1] - 0.01),
        ),
      ),
    [stage, Scene],
  );
  return (
    <section
      ref={sectionRef}
      id={stage.id}
      aria-labelledby={`${stage.id}-title`}
      className={`${ground} px-5 sm:px-8 pt-24 pb-20 lg:pl-[164px] lg:pr-14`}
    >
      <header className="flex items-baseline gap-4">
        <span className="font-display wide-cut font-extrabold text-[56px] lg:text-[96px] leading-none tracking-[-0.04em]">
          {stage.n}
        </span>
        <h2
          id={`${stage.id}-title`}
          className="font-display text-[26px] lg:text-[44px] font-semibold tracking-[-0.02em]"
        >
          {stage.title}
        </h2>
        <span className="mono ml-auto text-[13px] text-muted">
          {eraLine(stage)}
        </span>
      </header>
      {stage.beats.map((text, i) => (
        <div
          key={i}
          className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-14 items-center"
        >
          <p className="font-display text-[18px] lg:text-[22px] leading-[1.45] max-w-[40ch]">
            {text}
          </p>
          <div
            className={`relative ${wide ? "aspect-[2/1]" : "aspect-[6/7] max-h-[70svh] mx-auto w-full"}`}
          >
            <Scene p={frames[i]} wide={wide} />
          </div>
        </div>
      ))}
      <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tools">
        {stage.tools.map((t) => (
          <li
            key={t}
            className="mono text-[12px] px-2.5 py-1 rounded-[5px] border border-current/15 text-muted"
          >
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}
