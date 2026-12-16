import { useEffect, useRef, useState, type RefObject } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ChevronDown } from "lucide-react";
import { timeline } from "../data/timeline";

type Props = {
  active: number; // -1 opening, 0..7 stages, 8 ending
  refs: RefObject<HTMLElement | null>[];
  jump: (i: number) => void;
  wide: boolean;
};

const isNight = (active: number) => active >= 2;

/** Fills while its stage is pinned. */
function Fill({
  target,
  axis,
}: {
  target: RefObject<HTMLElement | null>;
  axis: "x" | "y";
}) {
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start start", "end end"],
  });
  const s = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <motion.span
      className={`absolute inset-0 bg-current ${axis === "x" ? "origin-left" : "origin-top"}`}
      style={axis === "x" ? { scaleX: s } : { scaleY: s }}
    />
  );
}

export default function Nav(props: Props) {
  return props.wide ? <Rail {...props} /> : <Bar {...props} />;
}

function Bar({ active, refs, jump }: Props) {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const night = isNight(active);
  const current = active >= 0 && active < 8 ? timeline[active] : null;

  useEffect(() => {
    if (!open) return;
    const close = (e: Event) => {
      if (
        e instanceof KeyboardEvent
          ? e.key === "Escape"
          : !menu.current?.contains(e.target as Node)
      )
        setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", close);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", close);
    };
  }, [open]);

  return (
    <div
      ref={menu}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${night ? "text-snow" : "text-ink"} ${
        open
          ? night
            ? "bg-night shadow-2xl"
            : "bg-paper shadow-2xl"
          : night
            ? "bg-night/85"
            : "bg-paper/85"
      } backdrop-blur-md`}
    >
      <nav
        aria-label="Design mode"
        className="h-11 flex items-center justify-between px-2"
      >
        <Link
          to="/"
          className="h-11 inline-flex items-center gap-1.5 px-3 text-[13px] font-medium"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Simple site
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="stage-menu"
          onClick={() => setOpen((o) => !o)}
          className={`h-9 my-1 inline-flex items-center gap-2 pl-3 pr-2.5 rounded-full text-[13px] font-medium border ${
            night ? "border-snow/20" : "border-ink/15"
          }`}
        >
          {(current || active === 8) && (
            <span className="mono text-[12px] opacity-70">
              {current ? current.n : "09"}
            </span>
          )}
          <span className="max-w-[40vw] truncate">
            {current ? current.title : active === 8 ? "Next" : "Stages"}
          </span>
          <ChevronDown
            className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </nav>
      <div className="flex gap-[3px] px-0 h-[2px]" aria-hidden="true">
        {refs.slice(0, 8).map((r, i) => (
          <span
            key={i}
            className={`relative flex-1 ${night ? "bg-snow/15 text-snow" : "bg-ink/10 text-ink"}`}
          >
            <Fill target={r} axis="x" />
          </span>
        ))}
      </div>
      {open && (
        <ol
          id="stage-menu"
          className="px-2 pb-3 pt-1 grid grid-cols-1 sm:grid-cols-2"
        >
          {timeline.map((s, i) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  jump(i);
                }}
                aria-current={active === i ? "step" : undefined}
                className="w-full min-h-11 flex items-center gap-3 px-3 rounded-lg text-left text-[15px]"
              >
                <span
                  className={`mono text-[12px] w-6 ${active === i ? "text-amber" : "text-muted"}`}
                >
                  {s.n}
                </span>
                <span className={active === i ? "font-semibold" : ""}>
                  {s.title}
                </span>
                <span className="mono text-[11px] text-muted ml-auto">
                  {s.era}
                </span>
              </button>
            </li>
          ))}
          <li>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                jump(8);
              }}
              className="w-full min-h-11 flex items-center gap-3 px-3 rounded-lg text-left text-[15px]"
            >
              <span className="mono text-[12px] w-6 text-muted">09</span>
              <span>Next, projects and contact</span>
            </button>
          </li>
        </ol>
      )}
    </div>
  );
}

function Rail({ active, refs, jump }: Props) {
  const night = isNight(active);
  return (
    <nav
      aria-label="Design mode"
      className={`fixed left-0 inset-y-0 z-50 w-[120px] flex flex-col items-start justify-between py-8 pl-7 transition-colors duration-500 ${
        night ? "text-snow" : "text-ink"
      }`}
    >
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-[13px] font-medium min-h-11 -my-3"
      >
        <ArrowLeft className="w-4 h-4" aria-hidden="true" /> Simple site
      </Link>
      <ol className="flex flex-col">
        {timeline.map((s, i) => (
          <li key={s.id} className="relative">
            <button
              type="button"
              onClick={() => jump(i)}
              aria-current={active === i ? "step" : undefined}
              className="group relative flex items-center gap-3 h-11 pr-2"
            >
              <span
                className={`mono text-[12px] w-[30px] text-center py-0.5 rounded-[4px] transition-colors ${
                  active === i
                    ? "bg-amber text-ink font-semibold"
                    : "text-muted group-hover:text-current"
                }`}
              >
                {s.n}
              </span>
              <span
                className={`absolute left-[44px] whitespace-nowrap text-[13px] font-medium px-2 py-1 rounded-md transition-opacity ${
                  night ? "bg-night/90" : "bg-paper/90"
                } opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`}
              >
                {s.title}
              </span>
            </button>
            {i < 7 && (
              <span
                className={`block relative ml-[14px] w-[2px] h-4 -my-1 ${night ? "bg-snow/12 text-snow" : "bg-ink/10 text-ink"}`}
                aria-hidden="true"
              >
                <Fill target={refs[i]} axis="y" />
              </span>
            )}
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => jump(8)}
        className="mono text-[12px] text-muted hover:text-current min-h-11 -my-3"
      >
        09 Next
      </button>
    </nav>
  );
}
