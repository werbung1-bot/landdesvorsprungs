import * as React from "react";

/** Lucide glyph wrapper — the only sanctioned icon source. */
export interface IconProps extends React.HTMLAttributes<HTMLElement> {
  /** Lucide icon name, kebab-case, e.g. "mic", "monitor-play", "arrow-right" */
  name: string;
  size?: number;
  strokeWidth?: number;
  color?: string;
}
export declare function Icon(props: IconProps): JSX.Element;
