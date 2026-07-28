import * as React from "react";

/** Clickable topic chip for taxonomy and filters. */
export interface TagProps {
  label?: string;
  active?: boolean;
  interactive?: boolean;
  onClick?: () => void;
  children?: React.ReactNode;
}
export declare function Tag(props: TagProps): JSX.Element;
