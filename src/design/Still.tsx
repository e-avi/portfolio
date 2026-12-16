import { useMemo } from "react";
import { motionValue } from "framer-motion";
import { timeline } from "../data/timeline";
import { scenes } from "./scenes";
import { useMedia } from "./kit";

/** A design-mode scene frozen at one moment, used as the picture on simple-mode pages. */
export default function Still({ stageId, at, className = "" }: { stageId: string; at: number; className?: string }) {
  const p = useMemo(() => motionValue(at), [at]);
  const wide = useMedia("(min-width: 768px)");
  const stage = timeline.find((s) => s.id === stageId)!;
  const Scene = scenes[stageId];
  return (
      <div
        aria-hidden="true"
        className={`relative overflow-hidden ${stage.theme === "night" ? "ground-night" : "ground-paper"} ${
          wide ? "aspect-[1200/600]" : "aspect-[360/440]"
        } ${className}`}
      >
        <div className="absolute inset-[5%]">
          <Scene p={p} wide={wide} />
        </div>
      </div>
  );
}
