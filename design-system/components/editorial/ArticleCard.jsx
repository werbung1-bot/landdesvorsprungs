import React from "react";
import { MediaFrame } from "./MediaFrame.jsx";
import { Badge } from "../core/Badge.jsx";

/**
 * Magazin teaser. layout="stack" for grids, "row" for lists, "feature" for the
 * lead story (large headline, serif standfirst).
 */
export function ArticleCard({
  topic,
  title,
  standfirst,
  author,
  date,
  readingTime,
  badge,
  image,
  layout = "stack",
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const feature = layout === "feature";
  const row = layout === "row";

  const meta = (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", letterSpacing: "var(--tracking-wide)", color: "var(--text-muted)", textTransform: "uppercase" }}>
      {author && <span>{author}</span>}
      {author && (date || readingTime) && <span style={{ color: "var(--ink-300)" }}>·</span>}
      {date && <span>{date}</span>}
      {readingTime && <span style={{ color: "var(--ink-300)" }}>·</span>}
      {readingTime && <span>{readingTime}</span>}
    </div>
  );

  return (
    <article
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
      style={{
        display: row ? "grid" : "flex",
        gridTemplateColumns: row ? "180px 1fr" : undefined,
        flexDirection: "column",
        gap: row ? "var(--space-6)" : "var(--space-5)",
        cursor: onClick ? "pointer" : "default",
        ...style,
      }}
    >
      <MediaFrame src={image} ratio={feature ? "16 / 9" : row ? "4 / 3" : "3 / 2"} label="Bildfläche" style={{ transition: "var(--transition-lift)", transform: hover && onClick ? "scale(1.012)" : "none" }} />
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
          {topic && (
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-11)", fontWeight: "var(--weight-medium)", letterSpacing: "var(--tracking-caps)", textTransform: "uppercase", color: "var(--text-accent)" }}>{topic}</span>
          )}
          {badge && <Badge tone="neutral">{badge}</Badge>}
        </div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontSize: feature ? "var(--size-38)" : row ? "var(--size-18)" : "var(--size-21)",
            fontWeight: "var(--weight-black)",
            letterSpacing: "var(--tracking-tightest)",
            lineHeight: "var(--leading-snug)",
            color: "var(--text-strong)",
            textDecoration: hover && onClick ? "underline" : "none",
            textDecorationThickness: 2, textUnderlineOffset: 3,
            margin: 0,
          }}
        >
          {title}
        </h3>
        {standfirst && (
          <p style={{ fontFamily: "var(--font-serif)", fontSize: feature ? "var(--size-21)" : "var(--size-16)", lineHeight: "var(--leading-relaxed)", color: "var(--text-secondary)", margin: 0 }}>{standfirst}</p>
        )}
        {meta}
      </div>
    </article>
  );
}
