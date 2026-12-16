import {
  createRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";
import { Link, useLocation } from "react-router-dom";
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "../data/portfolioData";
import { eras, timeline } from "../data/timeline";
import StageFrame from "../design/StageFrame";
import Nav from "../design/Nav";
import { scenes } from "../design/scenes";
import { useWide } from "../design/kit";

export default function DesignMode() {
  const refs = useMemo(
    () => Array.from({ length: 9 }, () => createRef<HTMLElement>()),
    [],
  );
  const [active, setActive] = useState(-1);
  const wide = useWide();
  const reduced = !!useReducedMotion();
  const { hash } = useLocation();

  const jump = useCallback(
    (i: number) => {
      const el = refs[i].current;
      if (!el) return;
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY,
        behavior: reduced ? "auto" : "smooth",
      });
    },
    [refs, reduced],
  );

  // Start at the top, or at a stage named in the URL hash.
  useEffect(() => {
    const i = [...timeline.map((s) => s.id), "next"].findIndex(
      (id) => `#${id}` === hash,
    );
    if (i >= 0) refs[i].current?.scrollIntoView();
    else window.scrollTo(0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Which section holds the middle of the screen.
  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const mid = window.innerHeight / 2;
      let a = -1;
      refs.forEach((r, i) => {
        const b = r.current?.getBoundingClientRect();
        if (b && b.top <= mid && b.bottom > mid) a = i;
      });
      setActive(a);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [refs]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative font-sans overflow-x-clip bg-night">
        <Nav active={active} refs={refs} jump={jump} wide={wide} />
        <main>
          <Opening jump={jump} />
          {timeline.map((stage, i) => (
            <StageFrame
              key={stage.id}
              stage={stage}
              Scene={scenes[stage.id]}
              sectionRef={refs[i]}
              wide={wide}
              reduced={reduced}
            />
          ))}
          <Ending sectionRef={refs[8]} />
        </main>
      </div>
    </MotionConfig>
  );
}

function Opening({ jump }: { jump: (i: number) => void }) {
  const fade = (d: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay: d, ease: [0.2, 0.7, 0.1, 1] as const },
  });
  return (
    <section
      aria-labelledby="name"
      className="ground-paper relative min-h-svh flex flex-col justify-between gap-12 px-5 sm:px-8 pt-24 pb-8 lg:pl-[164px] lg:pr-14 lg:pt-[12vh] lg:pb-12"
    >
      <div>
        <h1
          id="name"
          className="name-in font-display font-extrabold text-[clamp(64px,19vw,120px)] lg:text-[min(11vw,22vh)] leading-[0.84] tracking-[-0.045em]"
          style={{ fontStretch: "112%" }}
        >
          Vidit <br className="sm:hidden" />
          <span className="whitespace-nowrap">
            Saxena.
            <span
              aria-hidden="true"
              className="caret-blink inline-block align-baseline ml-[0.08em] w-[0.28em] h-[0.6em] rounded-[0.05em] bg-amber"
            />
          </span>
        </h1>
        <motion.p
          {...fade(0.45)}
          className="mt-6 lg:mt-8 font-display text-[clamp(22px,5.6vw,30px)] lg:text-[clamp(26px,2.5vw,42px)] font-semibold tracking-[-0.02em] leading-[1.1]"
        >
          Software engineer, now in AI security.
        </motion.p>
        <motion.p
          {...fade(0.6)}
          className="mt-4 max-w-[34ch] lg:max-w-[44ch] text-[17px] lg:text-[clamp(18px,1.4vw,22px)] leading-[1.45] text-ink/70"
        >
          Eight stages, from a compiler I wrote in college to a product that
          keeps sensitive data out of AI.
        </motion.p>
      </div>

      <motion.nav {...fade(0.8)} aria-label="Stages">
        <div className="grid grid-cols-2 lg:grid-cols-8 gap-x-4 lg:gap-x-0">
          {eras.map((era) => {
            const stages = timeline.filter((s) => s.era === era.name);
            const college = era.name === "College";
            return (
              <div
                key={era.name}
                className={`col-span-2 ${college ? "lg:col-span-2" : "lg:col-span-6"} lg:pr-6`}
              >
                <div className="flex items-center gap-3 mono text-[12px] text-ink/60 mt-4 lg:mt-0">
                  <span className="whitespace-nowrap">
                    {era.name}, {era.years}
                  </span>
                  <span className="h-px flex-1 bg-ink/20" aria-hidden="true" />
                </div>
                <ol
                  className={`grid grid-cols-2 ${college ? "lg:grid-cols-2" : "lg:grid-cols-6"} gap-x-4 lg:gap-x-6`}
                >
                  {stages.map((s) => (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => jump(timeline.indexOf(s))}
                        className="group w-full min-h-11 py-2.5 lg:pt-5 lg:pb-1 text-left flex lg:flex-col items-baseline lg:items-start gap-2 lg:gap-2 border-b lg:border-b-0 border-ink/10"
                      >
                        <span className="mono text-[12px] text-ink/50 lg:hidden">
                          {s.n}
                        </span>
                        <span
                          aria-hidden="true"
                          className="hidden lg:block font-display font-extrabold text-[clamp(30px,3.6vw,64px)] leading-[0.8] tracking-[-0.04em] text-ink/85 [font-stretch:100%] group-hover:[font-stretch:125%] group-focus-visible:[font-stretch:125%] group-hover:text-[#2447B8] transition-[font-stretch,color] duration-300"
                        >
                          {s.n}
                        </span>
                        <span className="text-[15px] lg:text-[clamp(14px,1.05vw,17px)] font-medium leading-tight group-hover:underline underline-offset-4">
                          {s.title}
                        </span>
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </motion.nav>
    </section>
  );
}

function Ending({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const email = portfolioData.socials.email.replace("mailto:", "");
  const link =
    "min-h-11 inline-flex items-center gap-3 text-[17px] lg:text-[19px] text-[#9DB8FF] hover:text-snow";
  return (
    <section
      ref={sectionRef}
      id="next"
      aria-labelledby="next-title"
      className="ground-night px-5 sm:px-8 pt-24 pb-10 lg:pl-[164px] lg:pr-14 lg:pt-32"
    >
      <div className="lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 className="font-display text-[clamp(28px,7vw,36px)] lg:text-[clamp(30px,2.6vw,44px)] font-semibold tracking-[-0.02em] leading-none">
            The stack so far
          </h2>
          <p className="mono text-[12px] lg:text-[13px] text-muted mt-3 mb-7">
            Each stage and the tools it added
          </p>
          <ol className="flex flex-col gap-2.5">
            {timeline.map((s, i) => (
              <StackRow key={s.id} i={i} />
            ))}
            <li className="rounded-xl border border-dashed border-snow/30 px-4 py-4 lg:px-5 flex items-center gap-4">
              <span className="mono text-[13px] w-9 text-center py-1 rounded-md border border-dashed border-snow/40">
                09
              </span>
              <span className="font-display text-[18px] lg:text-[20px] font-semibold">
                Next
              </span>
              <span
                aria-hidden="true"
                className="caret-blink inline-block w-[9px] h-[18px] rounded-[2px] bg-amber"
              />
            </li>
          </ol>
        </div>

        <div className="mt-16 lg:mt-9 lg:sticky lg:top-28 self-start">
          <h2
            id="next-title"
            className="font-display text-[clamp(32px,8vw,44px)] lg:text-[clamp(36px,3.4vw,58px)] font-semibold tracking-[-0.025em] leading-[1.04]"
          >
            Open to conversations about software and AI security.
          </h2>
          <ul className="mt-8 flex flex-col gap-1">
            <li>
              <a
                href={portfolioData.socials.email}
                className={`${link} break-all`}
              >
                <Mail className="w-5 h-5 shrink-0" aria-hidden="true" /> {email}
              </a>
            </li>
            <li>
              <a
                href={portfolioData.socials.github}
                target="_blank"
                rel="noreferrer"
                className={link}
              >
                <Github className="w-5 h-5" aria-hidden="true" /> GitHub
              </a>
            </li>
            <li>
              <a
                href={portfolioData.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className={link}
              >
                <Linkedin className="w-5 h-5" aria-hidden="true" /> LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-24 lg:mt-36">
        <h2 className="font-display text-[26px] lg:text-[34px] font-semibold tracking-[-0.02em]">
          Seven projects along the way
        </h2>
        <ul className="mt-6 grid lg:grid-cols-2 border-t border-snow/12">
          {portfolioData.projects.map((p) => {
            const stage = timeline.find((s) => s.id === p.stage)!;
            return (
              <li
                key={p.id}
                className="border-b border-snow/12 lg:odd:border-r lg:odd:pr-8 lg:even:pl-8"
              >
                <Link
                  to={`/projects/${p.id}`}
                  className="group grid grid-cols-[2.25rem_minmax(0,1fr)_auto] gap-x-3 py-5 items-baseline"
                >
                  <span className="mono text-[12px] text-muted">{stage.n}</span>
                  <span>
                    <span className="block font-display text-[19px] lg:text-[21px] font-semibold tracking-[-0.01em] group-hover:underline underline-offset-4">
                      {p.title}
                    </span>
                    <span className="block mt-1.5 text-[15px] leading-[1.45] text-snow/65">
                      {p.description}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="w-5 h-5 text-muted group-hover:text-snow transition-colors"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 text-[13px] text-muted">
        <Link
          to="/"
          className="min-h-11 inline-flex items-center gap-2 text-snow hover:underline underline-offset-4"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Back to the
          simple site
        </Link>
        <span className="mono">
          © {new Date().getFullYear()} {portfolioData.name}
        </span>
      </footer>
    </section>
  );
}

/** One stage chip settling onto the stack as it scrolls in (scrubs both ways). */
function StackRow({ i }: { i: number }) {
  const s = timeline[i];
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 72%"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [i % 2 ? 56 : -56, 0]);
  const rotate = useTransform(scrollYProgress, [0, 1], [i % 2 ? 2.5 : -2.5, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const now = i === timeline.length - 1;
  return (
    <motion.li
      ref={ref}
      style={{ x, rotate, opacity }}
      className="rounded-xl bg-[#111D31] border border-snow/10 px-4 py-3.5 lg:px-5 lg:py-4 grid grid-cols-[2.25rem_minmax(0,1fr)] lg:grid-cols-[2.25rem_11rem_minmax(0,1fr)] gap-x-4 gap-y-1 items-baseline"
    >
      <span
        className={`mono text-[13px] w-9 text-center py-1 rounded-md ${now ? "bg-amber text-ink font-semibold" : "border border-snow/25"}`}
      >
        {s.n}
      </span>
      <span className="font-display text-[18px] lg:text-[19px] font-semibold leading-tight">
        {s.title}
      </span>
      <span className="col-start-2 lg:col-start-3 mono text-[12px] lg:text-[12.5px] leading-[1.6] text-snow/60">
        {s.tools.join("  ·  ")}
      </span>
    </motion.li>
  );
}
