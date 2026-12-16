import type { ComponentType } from "react";
import { motion, useTransform } from "framer-motion";
import { AMBER, Svg, type SceneProps } from "../kit";
import { Architecture, DevOps } from "./Bank";
import { AISecurity } from "./Security";

// Stand-in until each stage's scene lands.
function Placeholder({ p, wide }: SceneProps) {
  const x = useTransform(p, [0.13, 0.92], wide ? [100, 1100] : [40, 320]);
  return (
    <Svg wide={wide}>
      <motion.rect y={wide ? 280 : 200} width={40} height={40} rx={6} fill={AMBER} style={{ x }} />
    </Svg>
  );
}

export const scenes: Record<string, ComponentType<SceneProps>> = {
  foundation: Placeholder,
  "machine-learning": Placeholder,
  "real-world": Placeholder,
  architecture: Architecture,
  devops: DevOps,
  cloud: Placeholder,
  "agentic-ai": Placeholder,
  "ai-security": AISecurity,
};
