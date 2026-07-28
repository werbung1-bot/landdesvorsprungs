import React from "react";
import { IconButton } from "../core/IconButton.jsx";

/** Podcast episode row for "Vorsprung im Gespräch": number, guest, duration, play. */
export function EpisodeCard({ number, title, guest, role, duration, date, playing = false, onPlay, tone = "light", style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const dark = tone === "dark";
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
      style={{
        display: "grid", gridTemplateColumns: "auto 1fr auto auto", alignItems: "center",
        gap: "var(--space-6)", padding: "var(--space-6) 0",
        borderBottom: `1px solid ${dark ? "var(--border-inverse)" : "var(--border-hairline)"}`,
        background: hover ? (dark ? "rgba(255,255,255,0.03)" : "transparent") : "transparent",
        transition: "var(--transition-control)",
        ...style,
      }}
    >
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-13)", color: dark ? "var(--text-inverse-muted)" : "var(--text-faint)", width: 34 }}>
        {String(number).padStart(2, "0")}
      </span>
      <div style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: "var(--size-18)", fontWeight: "var(--weight-bold)", letterSpacing: "var(--tracking-tight)", color: dark ? "var(--text-inverse)" : "var(--text-strong)" }}>
          {title}
        </span>
        {(guest || role) && (
          <span style={{ fontFamily: "var(--font-ui)", fontSize: "var(--size-13)", color: dark ? "var(--text-inverse-muted)" : "var(--text-muted)" }}>
            {guest}{role ? ` · ${role}` : ""}
          </span>
        )}
      </div>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--size-12)", color: dark ? "var(--text-inverse-muted)" : "var(--text-muted)", whiteSpace: "nowrap" }}>
        {date}{date && duration ? " · " : ""}{duration}
      </span>
      <IconButton icon={playing ? "pause" : "play"} label={playing ? "Pause" : "Abspielen"} variant={dark ? "inverse" : "outline"} round onClick={onPlay} />
    </div>
  );
}
