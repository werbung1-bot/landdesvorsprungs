import * as React from "react";

/** Magazin teaser in three layouts. */
export interface ArticleCardProps {
  topic?: string;
  title: string;
  standfirst?: string;
  author?: string;
  date?: string;
  readingTime?: string;
  badge?: string;
  image?: string;
  layout?: "stack" | "row" | "feature";
  onClick?: () => void;
}
export declare function ArticleCard(props: ArticleCardProps): JSX.Element;
