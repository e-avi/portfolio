import type { ComponentType } from "react";
import type { SceneProps } from "../kit";
import { Architecture, DevOps } from "./Bank";
import { AISecurity } from "./Security";
import { Foundation, MachineLearning } from "./College";
import { Agentic, Cloud, RealWorld } from "./Work";

export const scenes: Record<string, ComponentType<SceneProps>> = {
  foundation: Foundation,
  "machine-learning": MachineLearning,
  "real-world": RealWorld,
  architecture: Architecture,
  devops: DevOps,
  cloud: Cloud,
  "agentic-ai": Agentic,
  "ai-security": AISecurity,
};
