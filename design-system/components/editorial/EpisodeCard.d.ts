import * as React from "react";

/** Podcast episode row. */
export interface EpisodeCardProps {
  number: number;
  title: string;
  guest?: string;
  role?: string;
  duration?: string;
  date?: string;
  playing?: boolean;
  onPlay?: () => void;
  tone?: "light" | "dark";
}
export declare function EpisodeCard(props: EpisodeCardProps): JSX.Element;
