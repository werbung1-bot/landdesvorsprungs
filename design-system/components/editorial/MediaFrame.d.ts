import * as React from "react";

/** Image area, or labelled placeholder plate when no asset exists. */
export interface MediaFrameProps {
  src?: string;
  alt?: string;
  /** placeholder caption, e.g. "Bildfläche", "Screen am POS" */
  label?: string;
  /** CSS aspect-ratio string, e.g. "16 / 9" */
  ratio?: string;
  tone?: "sunken" | "dark" | "accent";
  overlay?: React.ReactNode;
}
export declare function MediaFrame(props: MediaFrameProps): JSX.Element;
