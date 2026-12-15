import type { CSSProperties } from "react";
import type { Project } from "@/data/project";

/** The app's two tones as CSS vars, for the glyph and its tile, band or card. */
export function brandVars(project: Project): CSSProperties {
  const brand = project.brand;
  if (!brand) return {};
  return { "--ground": brand.ground, "--accent": brand.accent } as CSSProperties;
}
