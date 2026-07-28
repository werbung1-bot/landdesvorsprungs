/* @ds-bundle: {"format":4,"namespace":"LandDesVorsprungsDesignSystem_44837b","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"ArticleCard","sourcePath":"components/editorial/ArticleCard.jsx"},{"name":"EpisodeCard","sourcePath":"components/editorial/EpisodeCard.jsx"},{"name":"EventCard","sourcePath":"components/editorial/EventCard.jsx"},{"name":"MediaFrame","sourcePath":"components/editorial/MediaFrame.jsx"},{"name":"NewsletterSignup","sourcePath":"components/editorial/NewsletterSignup.jsx"},{"name":"PullQuote","sourcePath":"components/editorial/PullQuote.jsx"},{"name":"SectionHeading","sourcePath":"components/editorial/SectionHeading.jsx"},{"name":"StatBlock","sourcePath":"components/editorial/StatBlock.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Textarea","sourcePath":"components/forms/Textarea.jsx"},{"name":"Breadcrumb","sourcePath":"components/navigation/Breadcrumb.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"1cc8d4b6d0e7","components/core/Button.jsx":"a453731800fb","components/core/Card.jsx":"6a68aa2d6d17","components/core/Icon.jsx":"382990f6f9cb","components/core/IconButton.jsx":"deae732f1506","components/core/Tag.jsx":"089342fe7848","components/editorial/ArticleCard.jsx":"61711855f289","components/editorial/EpisodeCard.jsx":"893e7ad55bdf","components/editorial/EventCard.jsx":"5c55b7d1167d","components/editorial/MediaFrame.jsx":"5dc44f171b51","components/editorial/NewsletterSignup.jsx":"bea43e2fc6b5","components/editorial/PullQuote.jsx":"1c6de79c1016","components/editorial/SectionHeading.jsx":"0625f56f0f59","components/editorial/StatBlock.jsx":"60d03e92d7ba","components/feedback/Dialog.jsx":"c028203b8222","components/feedback/Toast.jsx":"3a6bb8a85659","components/feedback/Tooltip.jsx":"783df3085602","components/forms/Checkbox.jsx":"6642893030c7","components/forms/Input.jsx":"8c36b8185988","components/forms/Radio.jsx":"3111ea6b3688","components/forms/Select.jsx":"41f9a0221434","components/forms/Switch.jsx":"2d89355a77d1","components/forms/Textarea.jsx":"14ba2652abe2","components/navigation/Breadcrumb.jsx":"11adaf538a97","components/navigation/Tabs.jsx":"86494ced87a6","ui_kits/plattform/ArticleScreen.jsx":"277e2f63189e","ui_kits/plattform/Chrome.jsx":"d1ee6c188f65","ui_kits/plattform/HomeScreen.jsx":"4cbad7c053c3","ui_kits/plattform/NetzwerkScreen.jsx":"4d1357556da6","ui_kits/plattform/PodcastScreen.jsx":"541d1abd0330","ui_kits/plattform/ThemenScreen.jsx":"4dbcd8cfe00b","ui_kits/vorsprung-brief/BriefScreen.jsx":"76c6cd245044"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LandDesVorsprungsDesignSystem_44837b = window.LandDesVorsprungsDesignSystem_44837b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  neutral: {
    background: "var(--ink-100)",
    color: "var(--ink-700)",
    border: "var(--ink-200)"
  },
  accent: {
    background: "var(--surface-accent)",
    color: "#fff",
    border: "transparent"
  },
  accentSoft: {
    background: "var(--surface-accent-soft)",
    color: "var(--rot-700)",
    border: "var(--rot-200)"
  },
  data: {
    background: "var(--status-info-bg)",
    color: "var(--status-info-fg)",
    border: "transparent"
  },
  success: {
    background: "var(--status-success-bg)",
    color: "var(--status-success-fg)",
    border: "transparent"
  },
  warning: {
    background: "var(--status-warning-bg)",
    color: "var(--status-warning-fg)",
    border: "transparent"
  },
  inverse: {
    background: "var(--ink-900)",
    color: "var(--paper-050)",
    border: "transparent"
  }
};

/** Small status/label marker. Mono type, uppercase, pill or square. */
function Badge({
  tone = "neutral",
  shape = "square",
  uppercase = true,
  style,
  children,
  ...rest
}) {
  const t = TONES[tone] || TONES.neutral;
  return /*#__PURE__*/React.createElement("span", _extends({}, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      fontWeight: "var(--weight-medium)",
      letterSpacing: "var(--tracking-caps)",
      textTransform: uppercase ? "uppercase" : "none",
      padding: "3px 7px",
      lineHeight: 1.25,
      borderRadius: shape === "pill" ? "var(--radius-pill)" : "var(--radius-xs)",
      background: t.background,
      color: t.color,
      border: `1px solid ${t.border}`,
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const useInteract = () => {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  return {
    hover,
    press,
    bind: {
      onMouseEnter: () => setHover(true),
      onMouseLeave: () => {
        setHover(false);
        setPress(false);
      },
      onMouseDown: () => setPress(true),
      onMouseUp: () => setPress(false)
    }
  };
};
const SIZES = {
  sm: {
    padding: "6px 12px",
    fontSize: "var(--size-13)",
    gap: "6px",
    minHeight: 30
  },
  md: {
    padding: "9px 18px",
    fontSize: "var(--size-14)",
    gap: "8px",
    minHeight: 38
  },
  lg: {
    padding: "13px 26px",
    fontSize: "var(--size-16)",
    gap: "10px",
    minHeight: 48
  }
};

/** Primary action control. Square-ish (3px), display type, no gradients. */
function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  iconLeft = null,
  iconRight = null,
  onClick,
  type = "button",
  style,
  children,
  ...rest
}) {
  const {
    hover,
    press,
    bind
  } = useInteract();
  const s = SIZES[size] || SIZES.md;
  const skins = {
    primary: {
      background: press ? "var(--rot-700)" : hover ? "var(--rot-600)" : "var(--rot-500)",
      color: "var(--text-on-accent)",
      border: "1px solid transparent"
    },
    secondary: {
      background: hover ? "var(--ink-900)" : "transparent",
      color: hover ? "var(--paper-050)" : "var(--ink-900)",
      border: "1px solid var(--ink-900)"
    },
    ghost: {
      background: press ? "var(--surface-press)" : hover ? "var(--surface-hover)" : "transparent",
      color: "var(--text-body)",
      border: "1px solid transparent"
    },
    inverse: {
      background: press ? "var(--paper-200)" : hover ? "var(--paper-000)" : "var(--paper-050)",
      color: "var(--ink-900)",
      border: "1px solid transparent"
    },
    link: {
      background: "transparent",
      color: hover ? "var(--rot-600)" : "var(--rot-500)",
      border: "1px solid transparent",
      padding: 0,
      minHeight: 0,
      textDecoration: "underline",
      textDecorationThickness: 1,
      textUnderlineOffset: 3
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick
  }, bind, rest, {
    style: {
      display: fullWidth ? "flex" : "inline-flex",
      width: fullWidth ? "100%" : undefined,
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      fontWeight: "var(--weight-semibold)",
      letterSpacing: "-0.005em",
      lineHeight: 1,
      borderRadius: "var(--radius-control)",
      cursor: disabled ? "not-allowed" : "pointer",
      transition: "var(--transition-control)",
      transform: press && !disabled && variant !== "link" ? "scale(var(--press-scale))" : "none",
      opacity: disabled ? 0.42 : 1,
      padding: s.padding,
      fontSize: s.fontSize,
      gap: s.gap,
      minHeight: s.minHeight,
      ...skins[variant],
      ...style
    }
  }), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Generic surface container: hairline border, 5px radius, optional hover lift. */
function Card({
  tone = "default",
  padding = "var(--space-7)",
  interactive = false,
  as = "div",
  style,
  children,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const Comp = as;
  const tones = {
    default: {
      background: "var(--surface-card)",
      border: "1px solid var(--border-hairline)",
      color: "var(--text-body)"
    },
    sunken: {
      background: "var(--surface-sunken)",
      border: "1px solid var(--border-hairline)",
      color: "var(--text-body)"
    },
    inverse: {
      background: "var(--surface-inverse)",
      border: "1px solid var(--border-inverse)",
      color: "var(--text-inverse)"
    },
    accent: {
      background: "var(--surface-accent)",
      border: "1px solid transparent",
      color: "#fff"
    },
    outline: {
      background: "transparent",
      border: "1px solid var(--border-subtle)",
      color: "var(--text-body)"
    }
  };
  return /*#__PURE__*/React.createElement(Comp, _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      borderRadius: "var(--radius-card)",
      padding,
      transition: "var(--transition-lift)",
      boxShadow: interactive && hover ? "var(--shadow-3)" : "var(--shadow-none)",
      transform: interactive && hover ? "translateY(var(--hover-lift))" : "none",
      cursor: interactive ? "pointer" : undefined,
      ...tones[tone],
      ...style
    }
  }), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Icon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Lucide glyph wrapper. Renders <i data-lucide> and asks the Lucide UMD script
 * (loaded from CDN by the host page) to swap it for an SVG.
 */
function Icon({
  name,
  size = 18,
  strokeWidth = 1.75,
  color = "currentColor",
  style,
  ...rest
}) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    if (window.lucide && ref.current) {
      try {
        window.lucide.createIcons({
          nameAttr: "data-lucide",
          root: ref.current.parentNode
        });
      } catch (e) {/* noop */}
    }
  });
  return /*#__PURE__*/React.createElement("i", _extends({
    ref: ref,
    "data-lucide": name,
    "aria-hidden": "true"
  }, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: size,
      height: size,
      flex: "0 0 auto",
      color,
      "--lucide-stroke": strokeWidth,
      strokeWidth,
      ...style
    }
  }));
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  sm: 30,
  md: 38,
  lg: 46
};

/** Square icon-only control: toolbar actions, player controls, close buttons. */
function IconButton({
  icon,
  label,
  variant = "ghost",
  size = "md",
  round = false,
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const px = SIZES[size] || SIZES.md;
  const skins = {
    ghost: {
      background: hover ? "var(--surface-hover)" : "transparent",
      color: "var(--text-body)",
      border: "1px solid transparent"
    },
    outline: {
      background: hover ? "var(--ink-900)" : "transparent",
      color: hover ? "var(--paper-050)" : "var(--ink-900)",
      border: "1px solid var(--border-subtle)"
    },
    solid: {
      background: hover ? "var(--rot-600)" : "var(--rot-500)",
      color: "#fff",
      border: "1px solid transparent"
    },
    inverse: {
      background: hover ? "rgba(255,255,255,0.16)" : "rgba(255,255,255,0.08)",
      color: "var(--paper-050)",
      border: "1px solid rgba(255,255,255,0.18)"
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: px,
      height: px,
      borderRadius: round ? "var(--radius-pill)" : "var(--radius-control)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.42 : 1,
      transition: "var(--transition-control)",
      ...skins[variant],
      ...style
    }
  }), typeof icon === "string" ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === "sm" ? 15 : size === "lg" ? 20 : 17
  }) : icon);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Topic chip: filters and article taxonomy (Retail, Tourismus, Smart City …). */
function Tag({
  label,
  active = false,
  interactive = true,
  onClick,
  style,
  children,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const Comp = interactive ? "button" : "span";
  return /*#__PURE__*/React.createElement(Comp, _extends({
    type: interactive ? "button" : undefined,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-13)",
      fontWeight: "var(--weight-medium)",
      lineHeight: 1,
      padding: "7px 13px",
      borderRadius: "var(--radius-chip)",
      cursor: interactive ? "pointer" : "default",
      transition: "var(--transition-control)",
      background: active ? "var(--ink-900)" : hover && interactive ? "var(--surface-hover)" : "transparent",
      color: active ? "var(--paper-050)" : "var(--text-secondary)",
      border: `1px solid ${active ? "var(--ink-900)" : "var(--border-subtle)"}`,
      ...style
    }
  }), label || children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/editorial/EpisodeCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Podcast episode row for "Vorsprung im Gespräch": number, guest, duration, play. */
function EpisodeCard({
  number,
  title,
  guest,
  role,
  duration,
  date,
  playing = false,
  onPlay,
  tone = "light",
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const dark = tone === "dark";
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      display: "grid",
      gridTemplateColumns: "auto 1fr auto auto",
      alignItems: "center",
      gap: "var(--space-6)",
      padding: "var(--space-6) 0",
      borderBottom: `1px solid ${dark ? "var(--border-inverse)" : "var(--border-hairline)"}`,
      background: hover ? dark ? "rgba(255,255,255,0.03)" : "transparent" : "transparent",
      transition: "var(--transition-control)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-13)",
      color: dark ? "var(--text-inverse-muted)" : "var(--text-faint)",
      width: 34
    }
  }, String(number).padStart(2, "0")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 4,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-18)",
      fontWeight: "var(--weight-bold)",
      letterSpacing: "var(--tracking-tight)",
      color: dark ? "var(--text-inverse)" : "var(--text-strong)"
    }
  }, title), (guest || role) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-13)",
      color: dark ? "var(--text-inverse-muted)" : "var(--text-muted)"
    }
  }, guest, role ? ` · ${role}` : "")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-12)",
      color: dark ? "var(--text-inverse-muted)" : "var(--text-muted)",
      whiteSpace: "nowrap"
    }
  }, date, date && duration ? " · " : "", duration), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: playing ? "pause" : "play",
    label: playing ? "Pause" : "Abspielen",
    variant: dark ? "inverse" : "outline",
    round: true,
    onClick: onPlay
  }));
}
Object.assign(__ds_scope, { EpisodeCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/EpisodeCard.jsx", error: String((e && e.message) || e) }); }

// components/editorial/EventCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Netzwerk event: date plate, format, city, seats and registration action. */
function EventCard({
  day,
  month,
  title,
  format = "Roundtable",
  city,
  time,
  seats,
  status = "open",
  onRegister,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const full = status === "full";
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      display: "grid",
      gridTemplateColumns: "84px 1fr auto",
      alignItems: "center",
      gap: "var(--space-7)",
      background: "var(--surface-card)",
      border: "1px solid var(--border-hairline)",
      borderRadius: "var(--radius-card)",
      padding: "var(--space-6)",
      boxShadow: hover ? "var(--shadow-2)" : "none",
      transition: "var(--transition-lift)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--ink-900)",
      color: "var(--paper-050)",
      borderRadius: "var(--radius-xs)",
      padding: "var(--space-4) 0"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-31)",
      fontWeight: "var(--weight-black)",
      lineHeight: 1,
      letterSpacing: "var(--tracking-tightest)"
    }
  }, day), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      letterSpacing: "var(--tracking-caps)",
      textTransform: "uppercase",
      marginTop: 4
    }
  }, month)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: format === "Digital" ? "data" : "accentSoft"
  }, format), full && /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "neutral"
  }, "Ausgebucht")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-21)",
      fontWeight: "var(--weight-bold)",
      letterSpacing: "var(--tracking-tight)",
      color: "var(--text-strong)"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-13)",
      color: "var(--text-muted)"
    }
  }, [city, time, seats].filter(Boolean).join(" · "))), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: full ? "ghost" : "secondary",
    disabled: full,
    onClick: onRegister
  }, full ? "Warteliste" : "Platz sichern"));
}
Object.assign(__ds_scope, { EventCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/EventCard.jsx", error: String((e && e.message) || e) }); }

// components/editorial/MediaFrame.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Image area for editorial content. Renders the supplied image, or a labelled
 * placeholder plate when no asset exists yet (the brand has no stock library).
 */
function MediaFrame({
  src,
  alt = "",
  label = "Bildfläche",
  ratio = "16 / 9",
  tone = "sunken",
  overlay = null,
  style,
  ...rest
}) {
  const bg = tone === "dark" ? "var(--ink-800)" : tone === "accent" ? "var(--rot-500)" : "var(--surface-sunken)";
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      position: "relative",
      aspectRatio: ratio,
      width: "100%",
      overflow: "hidden",
      background: bg,
      borderRadius: "var(--radius-media)",
      border: tone === "sunken" ? "1px solid var(--border-hairline)" : "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      ...style
    }
  }), src ? /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      letterSpacing: "var(--tracking-caps)",
      textTransform: "uppercase",
      color: tone === "sunken" ? "var(--text-faint)" : "rgba(255,255,255,0.72)"
    }
  }, label), overlay);
}
Object.assign(__ds_scope, { MediaFrame });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/MediaFrame.jsx", error: String((e && e.message) || e) }); }

// components/editorial/ArticleCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Magazin teaser. layout="stack" for grids, "row" for lists, "feature" for the
 * lead story (large headline, serif standfirst).
 */
function ArticleCard({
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
  const meta = /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      letterSpacing: "var(--tracking-wide)",
      color: "var(--text-muted)",
      textTransform: "uppercase"
    }
  }, author && /*#__PURE__*/React.createElement("span", null, author), author && (date || readingTime) && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--ink-300)"
    }
  }, "\xB7"), date && /*#__PURE__*/React.createElement("span", null, date), readingTime && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--ink-300)"
    }
  }, "\xB7"), readingTime && /*#__PURE__*/React.createElement("span", null, readingTime));
  return /*#__PURE__*/React.createElement("article", _extends({
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest, {
    style: {
      display: row ? "grid" : "flex",
      gridTemplateColumns: row ? "180px 1fr" : undefined,
      flexDirection: "column",
      gap: row ? "var(--space-6)" : "var(--space-5)",
      cursor: onClick ? "pointer" : "default",
      ...style
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.MediaFrame, {
    src: image,
    ratio: feature ? "16 / 9" : row ? "4 / 3" : "3 / 2",
    label: "Bildfl\xE4che",
    style: {
      transition: "var(--transition-lift)",
      transform: hover && onClick ? "scale(1.012)" : "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)"
    }
  }, topic && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      fontWeight: "var(--weight-medium)",
      letterSpacing: "var(--tracking-caps)",
      textTransform: "uppercase",
      color: "var(--text-accent)"
    }
  }, topic), badge && /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "neutral"
  }, badge)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: feature ? "var(--size-38)" : row ? "var(--size-18)" : "var(--size-21)",
      fontWeight: "var(--weight-black)",
      letterSpacing: "var(--tracking-tightest)",
      lineHeight: "var(--leading-snug)",
      color: "var(--text-strong)",
      textDecoration: hover && onClick ? "underline" : "none",
      textDecorationThickness: 2,
      textUnderlineOffset: 3,
      margin: 0
    }
  }, title), standfirst && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-serif)",
      fontSize: feature ? "var(--size-21)" : "var(--size-16)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-secondary)",
      margin: 0
    }
  }, standfirst), meta));
}
Object.assign(__ds_scope, { ArticleCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/ArticleCard.jsx", error: String((e && e.message) || e) }); }

// components/editorial/NewsletterSignup.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** „Der Vorsprung-Brief" signup block — inline in feeds, footers and article ends. */
function NewsletterSignup({
  kicker = "Der Vorsprung-Brief",
  title = "Wöchentlich: KI & Digital Signage in Österreich",
  description = "Ein Briefing, sieben Minuten Lesezeit, jeden Donnerstag. Kostenlos, jederzeit kündbar.",
  tone = "dark",
  onSubmit,
  submitted = false,
  style,
  ...rest
}) {
  const dark = tone === "dark";
  const [email, setEmail] = React.useState("");
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("section", _extends({}, rest, {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)",
      background: dark ? "var(--surface-inverse)" : "var(--surface-sunken)",
      border: dark ? "none" : "1px solid var(--border-hairline)",
      borderRadius: "var(--radius-card)",
      padding: "var(--space-9)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-12)",
      fontWeight: "var(--weight-medium)",
      letterSpacing: "var(--tracking-caps)",
      textTransform: "uppercase",
      color: dark ? "var(--rot-400)" : "var(--text-accent)"
    }
  }, kicker), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-31)",
      fontWeight: "var(--weight-black)",
      letterSpacing: "var(--tracking-tightest)",
      lineHeight: "var(--leading-snug)",
      color: dark ? "var(--text-inverse)" : "var(--text-strong)",
      margin: 0,
      maxWidth: 560
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-serif)",
      fontSize: "var(--size-16)",
      lineHeight: "var(--leading-relaxed)",
      color: dark ? "var(--text-inverse-muted)" : "var(--text-secondary)",
      margin: 0,
      maxWidth: 520
    }
  }, description), submitted ? /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-14)",
      color: dark ? "var(--paper-050)" : "var(--status-success-fg)",
      margin: 0
    }
  }, "Danke \u2014 bitte best\xE4tigen Sie die E-Mail in Ihrem Postfach.") : /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      onSubmit && onSubmit(email);
    },
    style: {
      display: "flex",
      gap: "var(--space-3)",
      flexWrap: "wrap",
      maxWidth: 520
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "email",
    required: true,
    placeholder: "ihre@firma.at",
    value: email,
    onChange: e => setEmail(e.target.value),
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: "1 1 240px",
      minWidth: 0,
      padding: "11px var(--space-5)",
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-14)",
      color: dark ? "var(--paper-050)" : "var(--text-body)",
      background: dark ? "rgba(255,255,255,0.06)" : "var(--surface-card)",
      border: `1px solid ${focus ? dark ? "var(--paper-050)" : "var(--ink-900)" : dark ? "rgba(255,255,255,0.22)" : "var(--border-subtle)"}`,
      borderRadius: "var(--radius-control)",
      outline: "none",
      transition: "var(--transition-control)"
    }
  }), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    type: "submit",
    variant: dark ? "inverse" : "primary"
  }, "Abonnieren")));
}
Object.assign(__ds_scope, { NewsletterSignup });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/NewsletterSignup.jsx", error: String((e && e.message) || e) }); }

// components/editorial/PullQuote.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Pull quote inside long-form articles and interviews. */
function PullQuote({
  quote,
  attribution,
  role,
  tone = "light",
  style,
  ...rest
}) {
  const dark = tone === "dark";
  return /*#__PURE__*/React.createElement("figure", _extends({}, rest, {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)",
      borderTop: `var(--rule-weight-strong) solid ${dark ? "var(--paper-050)" : "var(--border-accent)"}`,
      paddingTop: "var(--space-6)",
      margin: 0,
      ...style
    }
  }), /*#__PURE__*/React.createElement("blockquote", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-31)",
      fontWeight: "var(--weight-bold)",
      letterSpacing: "var(--tracking-tightest)",
      lineHeight: "var(--leading-snug)",
      color: dark ? "var(--text-inverse)" : "var(--text-strong)",
      textWrap: "pretty"
    }
  }, "\u201E", quote, "\u201C"), (attribution || role) && /*#__PURE__*/React.createElement("figcaption", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-12)",
      letterSpacing: "var(--tracking-wide)",
      textTransform: "uppercase",
      color: dark ? "var(--text-inverse-muted)" : "var(--text-muted)"
    }
  }, attribution, role ? ` — ${role}` : ""));
}
Object.assign(__ds_scope, { PullQuote });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/PullQuote.jsx", error: String((e && e.message) || e) }); }

// components/editorial/SectionHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Section opener: mono kicker + display headline + optional trailing action. */
function SectionHeading({
  kicker,
  title,
  description,
  action,
  tone = "light",
  rule = true,
  style,
  ...rest
}) {
  const inverse = tone === "dark";
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)",
      ...style
    }
  }), rule && /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: `var(--rule-weight-strong) solid ${inverse ? "var(--paper-050)" : "var(--border-strong)"}`
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      gap: "var(--space-8)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      maxWidth: 720
    }
  }, kicker && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-12)",
      fontWeight: "var(--weight-medium)",
      letterSpacing: "var(--tracking-caps)",
      textTransform: "uppercase",
      color: "var(--text-accent)"
    }
  }, kicker), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-31)",
      fontWeight: "var(--weight-black)",
      letterSpacing: "var(--tracking-tightest)",
      lineHeight: "var(--leading-snug)",
      color: inverse ? "var(--text-inverse)" : "var(--text-strong)",
      margin: 0
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-serif)",
      fontSize: "var(--size-18)",
      lineHeight: "var(--leading-relaxed)",
      color: inverse ? "var(--text-inverse-muted)" : "var(--text-secondary)",
      margin: 0
    }
  }, description)), action));
}
Object.assign(__ds_scope, { SectionHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/SectionHeading.jsx", error: String((e && e.message) || e) }); }

// components/editorial/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Single data point from a report — big mono figure, short label, source line. */
function StatBlock({
  value,
  unit,
  label,
  source,
  tone = "light",
  align = "left",
  style,
  ...rest
}) {
  const dark = tone === "dark";
  return /*#__PURE__*/React.createElement("div", _extends({}, rest, {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      textAlign: align,
      ...style
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 4,
      justifyContent: align === "center" ? "center" : "flex-start"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-47)",
      fontWeight: "var(--weight-black)",
      letterSpacing: "var(--tracking-tightest)",
      lineHeight: 1,
      color: dark ? "var(--text-inverse)" : "var(--text-strong)"
    }
  }, value), unit && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-21)",
      fontWeight: "var(--weight-bold)",
      color: "var(--text-accent)"
    }
  }, unit)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-14)",
      lineHeight: "var(--leading-normal)",
      color: dark ? "var(--text-inverse-muted)" : "var(--text-secondary)",
      maxWidth: 260
    }
  }, label), source && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      letterSpacing: "var(--tracking-wide)",
      color: dark ? "rgba(255,255,255,0.42)" : "var(--text-faint)"
    }
  }, source));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/editorial/StatBlock.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Modal dialog: event registration, whitepaper gate, media pitch form. */
function Dialog({
  open = true,
  title,
  description,
  onClose,
  footer,
  width = 520,
  children,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    role: "presentation",
    onClick: onClose,
    style: {
      position: "absolute",
      inset: 0,
      zIndex: 60,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "var(--scrim)",
      backdropFilter: "blur(2px)",
      padding: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement("div", _extends({
    role: "dialog",
    "aria-modal": "true",
    "aria-label": title,
    onClick: e => e.stopPropagation()
  }, rest, {
    style: {
      width: "100%",
      maxWidth: width,
      background: "var(--surface-card)",
      color: "var(--text-body)",
      border: "1px solid var(--border-hairline)",
      borderRadius: "var(--radius-dialog)",
      boxShadow: "var(--shadow-4)",
      padding: "var(--space-8)",
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-3)",
      flex: 1
    }
  }, title && /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-25)",
      fontWeight: "var(--weight-black)",
      letterSpacing: "var(--tracking-tightest)",
      color: "var(--text-strong)",
      margin: 0
    }
  }, title), description && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-serif)",
      fontSize: "var(--size-16)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-secondary)",
      margin: 0
    }
  }, description)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Schlie\xDFen",
    style: {
      border: "none",
      background: "transparent",
      cursor: "pointer",
      fontSize: 18,
      lineHeight: 1,
      color: "var(--text-muted)",
      padding: 4
    }
  }, "\u2715")), children, footer && /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "flex-end",
      gap: "var(--space-4)",
      paddingTop: "var(--space-2)"
    }
  }, footer)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const TONES = {
  neutral: {
    bar: "var(--ink-900)",
    fg: "var(--text-strong)"
  },
  success: {
    bar: "var(--gruen-500)",
    fg: "var(--text-strong)"
  },
  danger: {
    bar: "var(--rot-500)",
    fg: "var(--text-strong)"
  },
  info: {
    bar: "var(--blau-500)",
    fg: "var(--text-strong)"
  }
};

/** Transient confirmation, e.g. "Newsletter bestätigt" after signup. */
function Toast({
  title,
  message,
  tone = "neutral",
  onClose,
  style,
  ...rest
}) {
  const t = TONES[tone] || TONES.neutral;
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "status"
  }, rest, {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: "var(--space-5)",
      minWidth: 300,
      maxWidth: 420,
      padding: "var(--space-5) var(--space-6)",
      background: "var(--surface-card)",
      borderRadius: "var(--radius-md)",
      border: "1px solid var(--border-hairline)",
      borderLeft: `3px solid ${t.bar}`,
      boxShadow: "var(--shadow-3)",
      ...style
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 3,
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-14)",
      fontWeight: "var(--weight-bold)",
      color: t.fg
    }
  }, title), message && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-13)",
      color: "var(--text-muted)",
      lineHeight: "var(--leading-normal)"
    }
  }, message)), onClose && /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Schlie\xDFen",
    style: {
      border: "none",
      background: "transparent",
      cursor: "pointer",
      color: "var(--text-faint)",
      fontSize: 14,
      padding: 0
    }
  }, "\u2715"));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Hover label on dark ink, for icon-only controls and data points. */
function Tooltip({
  label,
  placement = "top",
  children,
  style,
  ...rest
}) {
  const [show, setShow] = React.useState(false);
  const pos = {
    top: {
      bottom: "calc(100% + 8px)",
      left: "50%",
      transform: "translateX(-50%)"
    },
    bottom: {
      top: "calc(100% + 8px)",
      left: "50%",
      transform: "translateX(-50%)"
    },
    left: {
      right: "calc(100% + 8px)",
      top: "50%",
      transform: "translateY(-50%)"
    },
    right: {
      left: "calc(100% + 8px)",
      top: "50%",
      transform: "translateY(-50%)"
    }
  }[placement];
  return /*#__PURE__*/React.createElement("span", _extends({
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false),
    onFocus: () => setShow(true),
    onBlur: () => setShow(false)
  }, rest, {
    style: {
      position: "relative",
      display: "inline-flex",
      ...style
    }
  }), children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: "absolute",
      zIndex: 40,
      whiteSpace: "nowrap",
      pointerEvents: "none",
      padding: "5px 9px",
      borderRadius: "var(--radius-xs)",
      background: "var(--ink-900)",
      color: "var(--paper-050)",
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-12)",
      lineHeight: 1.3,
      opacity: show ? 1 : 0,
      transition: `opacity var(--duration-fast) var(--ease-standard)`,
      ...pos
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Square checkbox — newsletter consent, multi-select filters. */
function Checkbox({
  label,
  description,
  checked = false,
  onChange,
  disabled = false,
  id,
  style,
  ...rest
}) {
  const uid = React.useMemo(() => id || "cb-" + Math.random().toString(36).slice(2, 7), [id]);
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: uid,
    style: {
      display: "flex",
      gap: "var(--space-4)",
      alignItems: description ? "flex-start" : "center",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: uid,
    type: "checkbox",
    checked: checked,
    onChange: onChange,
    disabled: disabled
  }, rest, {
    style: {
      position: "absolute",
      opacity: 0,
      width: 1,
      height: 1
    }
  })), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 18,
      height: 18,
      flex: "0 0 auto",
      marginTop: description ? 2 : 0,
      borderRadius: "var(--radius-xs)",
      border: `1px solid ${checked ? "var(--ink-900)" : "var(--border-subtle)"}`,
      background: checked ? "var(--ink-900)" : "var(--surface-card)",
      color: "var(--paper-000)",
      fontSize: 12,
      lineHeight: 1,
      transition: "var(--transition-control)"
    }
  }, checked ? "✓" : ""), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-14)",
      color: "var(--text-body)"
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-12)",
      color: "var(--text-muted)"
    }
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Single-line text field with label, hint and error states. */
function Input({
  label,
  hint,
  error,
  type = "text",
  placeholder,
  value,
  onChange,
  disabled = false,
  required = false,
  id,
  prefix = null,
  suffix = null,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const uid = React.useMemo(() => id || "in-" + Math.random().toString(36).slice(2, 7), [id]);
  const borderColor = error ? "var(--rot-500)" : focus ? "var(--ink-900)" : "var(--border-subtle)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: uid,
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-13)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--text-strong)"
    }
  }, label, required && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--rot-500)",
      marginLeft: 3
    }
  }, "*")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      background: disabled ? "var(--surface-disabled)" : "var(--surface-card)",
      border: `1px solid ${borderColor}`,
      borderRadius: "var(--radius-control)",
      padding: "0 var(--space-4)",
      boxShadow: focus ? error ? "var(--shadow-focus-danger)" : "var(--shadow-focus)" : "none",
      transition: "var(--transition-control)"
    }
  }, prefix, /*#__PURE__*/React.createElement("input", _extends({
    id: uid,
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest, {
    style: {
      flex: 1,
      border: "none",
      outline: "none",
      background: "transparent",
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-14)",
      color: "var(--text-body)",
      padding: "10px 0",
      minWidth: 0
    }
  })), suffix), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-12)",
      color: error ? "var(--status-danger-fg)" : "var(--text-muted)"
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Radio option, one per exclusive choice (e.g. Zielgruppe on signup). */
function Radio({
  label,
  description,
  checked = false,
  name,
  value,
  onChange,
  disabled = false,
  id,
  style,
  ...rest
}) {
  const uid = React.useMemo(() => id || "rd-" + Math.random().toString(36).slice(2, 7), [id]);
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: uid,
    style: {
      display: "flex",
      gap: "var(--space-4)",
      alignItems: description ? "flex-start" : "center",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: uid,
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    onChange: onChange,
    disabled: disabled
  }, rest, {
    style: {
      position: "absolute",
      opacity: 0,
      width: 1,
      height: 1
    }
  })), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 18,
      height: 18,
      flex: "0 0 auto",
      marginTop: description ? 2 : 0,
      borderRadius: "var(--radius-pill)",
      border: `1px solid ${checked ? "var(--rot-500)" : "var(--border-subtle)"}`,
      background: "var(--surface-card)",
      transition: "var(--transition-control)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 9,
      height: 9,
      borderRadius: "var(--radius-pill)",
      background: checked ? "var(--rot-500)" : "transparent"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-14)",
      color: "var(--text-body)"
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-12)",
      color: "var(--text-muted)"
    }
  }, description)));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Native select styled to match Input; used for sorting and topic filters. */
function Select({
  label,
  hint,
  options = [],
  value,
  onChange,
  disabled = false,
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const uid = React.useMemo(() => id || "se-" + Math.random().toString(36).slice(2, 7), [id]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: uid,
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-13)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--text-strong)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "flex"
    }
  }, /*#__PURE__*/React.createElement("select", _extends({
    id: uid,
    value: value,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest, {
    style: {
      appearance: "none",
      WebkitAppearance: "none",
      width: "100%",
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-14)",
      color: "var(--text-body)",
      padding: "10px var(--space-9) 10px var(--space-4)",
      background: disabled ? "var(--surface-disabled)" : "var(--surface-card)",
      border: `1px solid ${focus ? "var(--ink-900)" : "var(--border-subtle)"}`,
      borderRadius: "var(--radius-control)",
      outline: "none",
      boxShadow: focus ? "var(--shadow-focus)" : "none",
      transition: "var(--transition-control)",
      cursor: disabled ? "not-allowed" : "pointer"
    }
  }), options.map(o => {
    const opt = typeof o === "string" ? {
      value: o,
      label: o
    } : o;
    return /*#__PURE__*/React.createElement("option", {
      key: opt.value,
      value: opt.value
    }, opt.label);
  })), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: "absolute",
      right: 14,
      top: "50%",
      transform: "translateY(-50%)",
      pointerEvents: "none",
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      color: "var(--text-muted)"
    }
  }, "\u25BE")), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-12)",
      color: "var(--text-muted)"
    }
  }, hint));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Binary toggle — newsletter frequency, dark signage preview, consent settings. */
function Switch({
  label,
  checked = false,
  onChange,
  disabled = false,
  id,
  style,
  ...rest
}) {
  const uid = React.useMemo(() => id || "sw-" + Math.random().toString(36).slice(2, 7), [id]);
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: uid,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-4)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      ...style
    }
  }, /*#__PURE__*/React.createElement("input", _extends({
    id: uid,
    type: "checkbox",
    role: "switch",
    checked: checked,
    onChange: onChange,
    disabled: disabled
  }, rest, {
    style: {
      position: "absolute",
      opacity: 0,
      width: 1,
      height: 1
    }
  })), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      position: "relative",
      width: 40,
      height: 22,
      flex: "0 0 auto",
      borderRadius: "var(--radius-pill)",
      background: checked ? "var(--rot-500)" : "var(--ink-300)",
      transition: "background-color var(--duration-fast) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 3,
      left: checked ? 21 : 3,
      width: 16,
      height: 16,
      borderRadius: "var(--radius-pill)",
      background: "var(--paper-000)",
      boxShadow: "var(--shadow-1)",
      transition: "left var(--duration-fast) var(--ease-standard)"
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-14)",
      color: "var(--text-body)"
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/Textarea.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Multi-line text field — pitch forms, event registration notes. */
function Textarea({
  label,
  hint,
  error,
  rows = 4,
  placeholder,
  value,
  onChange,
  disabled = false,
  id,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const uid = React.useMemo(() => id || "ta-" + Math.random().toString(36).slice(2, 7), [id]);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-2)",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: uid,
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-13)",
      fontWeight: "var(--weight-semibold)",
      color: "var(--text-strong)"
    }
  }, label), /*#__PURE__*/React.createElement("textarea", _extends({
    id: uid,
    rows: rows,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest, {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-14)",
      lineHeight: "var(--leading-normal)",
      color: "var(--text-body)",
      padding: "10px var(--space-4)",
      resize: "vertical",
      background: disabled ? "var(--surface-disabled)" : "var(--surface-card)",
      border: `1px solid ${error ? "var(--rot-500)" : focus ? "var(--ink-900)" : "var(--border-subtle)"}`,
      borderRadius: "var(--radius-control)",
      outline: "none",
      boxShadow: focus ? "var(--shadow-focus)" : "none",
      transition: "var(--transition-control)"
    }
  })), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-12)",
      color: error ? "var(--status-danger-fg)" : "var(--text-muted)"
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Textarea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Textarea.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Breadcrumb.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Slash-separated breadcrumb trail for article and report pages. */
function Breadcrumb({
  items = [],
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    "aria-label": "Breadcrumb"
  }, rest, {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-12)",
      letterSpacing: "var(--tracking-wide)",
      textTransform: "uppercase",
      ...style
    }
  }), items.map((raw, i) => {
    const it = typeof raw === "string" ? {
      label: raw
    } : raw;
    const last = i === items.length - 1;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: it.label + i
    }, last || !it.href ? /*#__PURE__*/React.createElement("span", {
      style: {
        color: last ? "var(--text-strong)" : "var(--text-muted)"
      }
    }, it.label) : /*#__PURE__*/React.createElement("a", {
      href: it.href,
      style: {
        color: "var(--text-muted)",
        textDecoration: "none"
      }
    }, it.label), !last && /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        color: "var(--ink-300)"
      }
    }, "/"));
  }));
}
Object.assign(__ds_scope, { Breadcrumb });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Breadcrumb.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/** Underline tab bar — section switching within Magazin, Podcast, Netzwerk views. */
function Tabs({
  items = [],
  value,
  onChange,
  variant = "underline",
  style,
  ...rest
}) {
  const active = value ?? (items[0] && (items[0].value || items[0]));
  return /*#__PURE__*/React.createElement("div", _extends({
    role: "tablist"
  }, rest, {
    style: {
      display: "flex",
      gap: variant === "underline" ? "var(--space-7)" : "var(--space-2)",
      borderBottom: variant === "underline" ? "1px solid var(--border-hairline)" : "none",
      ...style
    }
  }), items.map(raw => {
    const it = typeof raw === "string" ? {
      value: raw,
      label: raw
    } : raw;
    const on = it.value === active;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      role: "tab",
      "aria-selected": on,
      onClick: () => onChange && onChange(it.value),
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        fontFamily: "var(--font-display)",
        fontSize: "var(--size-14)",
        fontWeight: on ? "var(--weight-bold)" : "var(--weight-medium)",
        color: on ? "var(--text-strong)" : "var(--text-muted)",
        background: variant === "pill" ? on ? "var(--ink-900)" : "transparent" : "transparent",
        border: variant === "pill" ? "1px solid var(--border-subtle)" : "none",
        borderRadius: variant === "pill" ? "var(--radius-pill)" : 0,
        padding: variant === "pill" ? "7px 15px" : "0 0 var(--space-4)",
        marginBottom: variant === "underline" ? -1 : 0,
        borderBottom: variant === "underline" ? `2px solid ${on ? "var(--rot-500)" : "transparent"}` : undefined,
        cursor: "pointer",
        transition: "var(--transition-control)"
      }
    }, it.label, it.count != null && /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: "var(--size-11)",
        color: "var(--text-faint)"
      }
    }, it.count));
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/plattform/ArticleScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  Breadcrumb,
  MediaFrame,
  PullQuote,
  StatBlock,
  Tag,
  Badge,
  ArticleCard,
  NewsletterSignup,
  IconButton,
  Tooltip,
  SectionHeading
} = window.LDV;
function ArticleScreen({
  article,
  onOpenArticle,
  onNavigate
}) {
  const a = article || window.ARTICLES[0];
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("article", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-9) var(--space-8) var(--space-11)"
    }
  }, /*#__PURE__*/React.createElement(Breadcrumb, {
    items: [{
      label: "Magazin",
      href: "#"
    }, {
      label: a.topic,
      href: "#"
    }, {
      label: "Case Study"
    }]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-narrow)",
      margin: "var(--space-8) 0 var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)",
      marginBottom: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "lv-kicker"
  }, a.topic), /*#__PURE__*/React.createElement(Badge, {
    tone: "neutral"
  }, "Case Study")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--size-58)"
    }
  }, a.title), /*#__PURE__*/React.createElement("p", {
    className: "lv-lead",
    style: {
      marginTop: "var(--space-6)"
    }
  }, a.standfirst), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)",
      marginTop: "var(--space-7)",
      paddingTop: "var(--space-5)",
      borderTop: "1px solid var(--border-hairline)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      letterSpacing: "var(--tracking-wide)",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, a.author, " \xB7 ", a.date, " \xB7 ", a.readingTime), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }), /*#__PURE__*/React.createElement(Tooltip, {
    label: "Merken"
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "bookmark",
    label: "Merken",
    variant: "outline",
    size: "sm"
  })), /*#__PURE__*/React.createElement(Tooltip, {
    label: "Auf LinkedIn teilen"
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "share-2",
    label: "Teilen",
    variant: "outline",
    size: "sm"
  })))), /*#__PURE__*/React.createElement(MediaFrame, {
    ratio: "16 / 7",
    label: `Bildfläche · ${a.topic}`
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      color: "var(--text-faint)",
      marginTop: "var(--space-4)",
      letterSpacing: "var(--tracking-wide)"
    }
  }, "BILDUNTERSCHRIFT \xB7 Kein Bildmaterial geliefert"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "var(--container-narrow) 1fr",
      gap: "var(--space-11)",
      marginTop: "var(--space-10)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "lv-prose"
  }, /*#__PURE__*/React.createElement("p", null, "Seit M\xE4rz entscheidet in einer Salzburger Filiale kein Mensch mehr, welches Angebot auf welchem Screen erscheint. Ein Modell wertet Lagerstand, Wetterprognose und Frequenzdaten aus und spielt die Fl\xE4che in Viertelstundenschritten neu aus."), /*#__PURE__*/React.createElement("p", null, "Der Aufwand liegt nicht in der Technik. \u201EDie Screens hingen l\xE4ngst\", sagt die Marketingleitung. Die Arbeit lag darin, Verantwortung neu zu verteilen: Wer haftet f\xFCr einen Preis, den niemand freigegeben hat?"), /*#__PURE__*/React.createElement(PullQuote, {
    quote: "Ein Screen ohne Daten ist ein Plakat mit Stromrechnung.",
    attribution: "Katrin Berger",
    role: "CMO, Interspar",
    style: {
      margin: "var(--space-9) 0"
    }
  }), /*#__PURE__*/React.createElement("p", null, "Die Antwort des Hauses ist ein Regelwerk statt eines Freigabeprozesses: Preisspannen, Sperrzeiten und Sortimentsgrenzen sind gesetzt, innerhalb dieser Grenzen entscheidet das Modell allein. Vier Wochen Testbetrieb, danach der Rollout auf zw\xF6lf Standorte."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-8)",
      margin: "var(--space-9) 0",
      padding: "var(--space-8) 0",
      borderTop: "2px solid var(--border-strong)",
      borderBottom: "1px solid var(--border-hairline)"
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    value: "12",
    label: "Filialen nach dem Rollout im Juni.",
    source: "Platzhalterwert"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "40",
    unit: "%",
    label: "weniger Planungszeit im Marketing.",
    source: "Platzhalterwert"
  })), /*#__PURE__*/React.createElement("p", null, "Offen bleibt die Frage der Messbarkeit. Umsatzeffekte lassen sich in einem Lebensmittelmarkt schwer isolieren \u2014 der Betrieb rechnet daher intern mit gesparter Arbeitszeit, nicht mit Mehrumsatz."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      flexWrap: "wrap",
      marginTop: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    label: "Retail & Handel",
    interactive: false
  }), /*#__PURE__*/React.createElement(Tag, {
    label: "POS",
    interactive: false
  }), /*#__PURE__*/React.createElement(Tag, {
    label: "Preisautomatisierung",
    interactive: false
  }))), /*#__PURE__*/React.createElement("aside", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "2px solid var(--border-strong)",
      paddingTop: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "lv-kicker",
    style: {
      color: "var(--text-muted)"
    }
  }, "Weiterlesen")), window.ARTICLES.slice(1, 4).map(x => /*#__PURE__*/React.createElement("div", {
    key: x.id,
    style: {
      borderBottom: "1px solid var(--border-hairline)",
      paddingBottom: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(ArticleCard, _extends({
    layout: "row"
  }, x, {
    standfirst: undefined,
    onClick: () => onOpenArticle(x)
  }))))))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-8) var(--space-12)"
    }
  }, /*#__PURE__*/React.createElement(NewsletterSignup, {
    tone: "light",
    title: "Diesen Fall vertieft im Vorsprung-Brief",
    description: "Donnerstags: was hinter den Projekten steckt, die es in kein Pressefoto schaffen.",
    onSubmit: () => onNavigate("netzwerk")
  })));
}
Object.assign(window, {
  ArticleScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/plattform/ArticleScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/plattform/Chrome.jsx
try { (() => {
const LDV = window.LandDesVorsprungsDesignSystem_44837b;
const ARTICLES = [{
  id: "a1",
  topic: "Retail & Handel",
  title: "Wenn der Screen den Preis kennt",
  standfirst: "In Salzburg entscheidet seit März ein Modell, welches Angebot wann auf welcher Fläche läuft — Wetter, Lagerstand und Tageszeit fließen ein.",
  author: "Miriam Hofer",
  date: "18. Juli 2026",
  readingTime: "9 Min."
}, {
  id: "a2",
  topic: "Tourismus & Gastronomie",
  title: "Besucherlenkung im Zillertal",
  standfirst: "Dynamische Displays verteilen Gäste über den Tag statt über die Saison.",
  author: "David Ritter",
  date: "14. Juli 2026",
  readingTime: "6 Min."
}, {
  id: "a3",
  topic: "Smart City & Industrie",
  title: "Linz testet Echtzeit-Bürgerinfo",
  standfirst: "34 Stadtflächen, ein Datenmodell, zwei Sprachen.",
  author: "Anna Zeiler",
  date: "09. Juli 2026",
  readingTime: "4 Min."
}, {
  id: "a4",
  topic: "KI-Strategie",
  title: "Die drei Fragen vor jedem Signage-Projekt",
  standfirst: "Wer entscheidet über den Inhalt, wenn niemand mehr Inhalte plant?",
  author: "Miriam Hofer",
  date: "04. Juli 2026",
  readingTime: "7 Min."
}, {
  id: "a5",
  topic: "Retail & Handel",
  title: "Wie ein Tiroler Möbelhaus 40 % Planungszeit sparte",
  standfirst: "Aus 12 Filialkalendern wurde ein Regelwerk.",
  author: "David Ritter",
  date: "28. Juni 2026",
  readingTime: "8 Min."
}, {
  id: "a6",
  topic: "Digital Signage",
  title: "Screens-as-a-Service: die Rechnung dahinter",
  standfirst: "Was Betreiber wirklich zahlen — und was sie dafür bekommen.",
  author: "Anna Zeiler",
  date: "21. Juni 2026",
  readingTime: "11 Min."
}];
const EPISODES = [{
  number: 12,
  title: "Screens, die mitdenken",
  guest: "Katrin Berger",
  role: "CMO, Interspar",
  duration: "26 Min.",
  date: "11. Juli"
}, {
  number: 11,
  title: "KI im Tourismusbüro",
  guest: "Georg Pichler",
  role: "Innovation Lead, Tirol Werbung",
  duration: "24 Min.",
  date: "04. Juli"
}, {
  number: 10,
  title: "Datenschutz am Display",
  guest: "Dr. Eva Marek",
  role: "Juristin, WKO",
  duration: "31 Min.",
  date: "27. Juni"
}];
const EVENTS = [{
  day: "18",
  month: "Sep",
  title: "Vorsprung-Lunch Wien",
  format: "Lunch",
  city: "Wien",
  time: "12:00–14:00",
  seats: "6 Plätze frei"
}, {
  day: "02",
  month: "Okt",
  title: "Roundtable: KI im Tourismus",
  format: "Digital",
  city: "Online",
  time: "16:00–17:00",
  seats: "unbegrenzt"
}, {
  day: "15",
  month: "Okt",
  title: "Vorsprung-Abend Linz",
  format: "Abend-Event",
  city: "Linz",
  time: "18:30–21:00",
  status: "full"
}, {
  day: "06",
  month: "Nov",
  title: "Roundtable: Signage-ROI",
  format: "Digital",
  city: "Online",
  time: "16:00–17:00",
  seats: "unbegrenzt"
}];
const TOPICS = ["Alle Themen", "Retail & Handel", "Tourismus & Gastronomie", "Smart City & Industrie", "KI-Strategie", "Digital Signage"];
function Wordmark({
  tone = "light",
  size = 17
}) {
  const dark = tone === "dark";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      width: 8,
      height: size * 2.1
    }
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      flex: 1,
      background: "var(--rot-500)"
    }
  }), /*#__PURE__*/React.createElement("i", {
    style: {
      flex: 1,
      background: dark ? "var(--paper-050)" : "#fff",
      borderLeft: dark ? "none" : "1px solid var(--border-hairline)",
      borderRight: dark ? "none" : "1px solid var(--border-hairline)"
    }
  }), /*#__PURE__*/React.createElement("i", {
    style: {
      flex: 1,
      background: "var(--rot-500)"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      textTransform: "uppercase",
      letterSpacing: "-0.035em",
      fontSize: size,
      lineHeight: 1.02,
      color: dark ? "var(--paper-050)" : "var(--text-strong)"
    }
  }, "Land des", /*#__PURE__*/React.createElement("br", null), "Vorsprungs"));
}
function SiteHeader({
  current,
  onNavigate
}) {
  const {
    Button,
    IconButton
  } = LDV;
  const nav = [{
    id: "home",
    label: "Start"
  }, {
    id: "themen",
    label: "Magazin"
  }, {
    id: "podcast",
    label: "Podcast"
  }, {
    id: "netzwerk",
    label: "Netzwerk"
  }];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 30,
      background: "rgba(251,250,248,0.92)",
      backdropFilter: "var(--blur-panel)",
      borderBottom: "1px solid var(--border-hairline)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-8)",
      height: "var(--header-height)",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onNavigate("home"),
    style: {
      border: "none",
      background: "transparent",
      cursor: "pointer",
      padding: 0
    }
  }, /*#__PURE__*/React.createElement(Wordmark, null)), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: "var(--space-7)",
      flex: 1
    }
  }, nav.map(n => /*#__PURE__*/React.createElement("button", {
    key: n.id,
    onClick: () => onNavigate(n.id),
    style: {
      border: "none",
      background: "transparent",
      cursor: "pointer",
      padding: "6px 0",
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-14)",
      fontWeight: current === n.id ? 700 : 500,
      color: current === n.id ? "var(--text-strong)" : "var(--text-secondary)",
      borderBottom: `2px solid ${current === n.id ? "var(--rot-500)" : "transparent"}`
    }
  }, n.label))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "search",
    label: "Suchen"
  }), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    onClick: () => onNavigate("netzwerk")
  }, "Newsletter"))));
}
function SiteFooter() {
  const cols = [{
    h: "Magazin",
    items: ["Retail & Handel", "Tourismus", "Smart City", "Reports"]
  }, {
    h: "Podcast",
    items: ["Alle Folgen", "Gast werden", "Spotify", "Apple Podcasts"]
  }, {
    h: "Netzwerk",
    items: ["Der Vorsprung-Brief", "Roundtables", "LinkedIn-Community", "Partner werden"]
  }, {
    h: "Medium",
    items: ["Über uns", "Mediadaten", "Impressum", "Datenschutz"]
  }];
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "var(--surface-inverse)",
      color: "var(--text-inverse)",
      padding: "var(--space-12) 0 var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr repeat(4, 1fr)",
      gap: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    tone: "dark"
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-serif)",
      fontSize: "var(--size-14)",
      lineHeight: "var(--leading-relaxed)",
      color: "var(--text-inverse-muted)",
      maxWidth: 260
    }
  }, "Das Medium & Netzwerk f\xFCr die visuelle und digitale Zukunft der \xF6sterreichischen Wirtschaft.")), cols.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.h,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      letterSpacing: "var(--tracking-caps)",
      textTransform: "uppercase",
      color: "var(--rot-400)"
    }
  }, c.h), c.items.map(i => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-13)",
      color: "var(--text-inverse-muted)",
      textDecoration: "none"
    }
  }, i))))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--border-inverse)",
      marginTop: "var(--space-10)",
      paddingTop: "var(--space-6)",
      display: "flex",
      justifyContent: "space-between",
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      letterSpacing: "var(--tracking-wide)",
      textTransform: "uppercase",
      color: "rgba(255,255,255,0.42)"
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Land des Vorsprungs \xB7 Wien"), /*#__PURE__*/React.createElement("span", null, "Unabh\xE4ngig \xB7 \xD6sterreich"))));
}
Object.assign(window, {
  LDV,
  ARTICLES,
  EPISODES,
  EVENTS,
  TOPICS,
  Wordmark,
  SiteHeader,
  SiteFooter
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/plattform/Chrome.jsx", error: String((e && e.message) || e) }); }

// ui_kits/plattform/HomeScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  SectionHeading,
  ArticleCard,
  EpisodeCard,
  StatBlock,
  NewsletterSignup,
  Button,
  Tag,
  Badge,
  MediaFrame
} = window.LDV;
function HomeScreen({
  onOpenArticle,
  onNavigate,
  filter,
  setFilter
}) {
  const shown = filter === "Alle Themen" ? window.ARTICLES : window.ARTICLES.filter(a => a.topic === filter);
  const lead = window.ARTICLES[0];
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-11) var(--space-8) var(--space-10)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-5)",
      marginBottom: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "lv-kicker"
  }, "Ausgabe 07 \xB7 Juli 2026"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      borderTop: "1px solid var(--border-hairline)"
    }
  }), /*#__PURE__*/React.createElement(Badge, {
    tone: "accentSoft"
  }, "Neuer Report")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.55fr 1fr",
      gap: "var(--space-10)"
    }
  }, /*#__PURE__*/React.createElement(ArticleCard, _extends({
    layout: "feature"
  }, lead, {
    onClick: () => onOpenArticle(lead)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-7)",
      borderLeft: "1px solid var(--border-hairline)",
      paddingLeft: "var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "lv-kicker",
    style: {
      color: "var(--text-muted)"
    }
  }, "Aktuell"), window.ARTICLES.slice(1, 4).map(a => /*#__PURE__*/React.createElement("div", {
    key: a.id,
    style: {
      paddingBottom: "var(--space-6)",
      borderBottom: "1px solid var(--border-hairline)"
    }
  }, /*#__PURE__*/React.createElement(ArticleCard, _extends({
    layout: "row"
  }, a, {
    standfirst: undefined,
    onClick: () => onOpenArticle(a)
  })))), /*#__PURE__*/React.createElement(Button, {
    variant: "link",
    onClick: () => onNavigate("themen")
  }, "Alle Beitr\xE4ge ansehen")))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-8) var(--space-12)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    kicker: "Schwerpunkte",
    title: "Wo KI auf Screens trifft",
    description: "Praxisnahe Case Studies aus Handel, Tourismus, Industrie und Verwaltung \u2014 mit Zahlen, Beteiligten und Kosten.",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      size: "sm",
      onClick: () => onNavigate("themen")
    }, "Zum Magazin")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      flexWrap: "wrap",
      margin: "var(--space-7) 0 var(--space-9)"
    }
  }, window.TOPICS.map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    label: t,
    active: t === filter,
    onClick: () => setFilter(t)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "var(--space-9)"
    }
  }, (shown.length ? shown : window.ARTICLES).slice(0, 3).map(a => /*#__PURE__*/React.createElement(ArticleCard, _extends({
    key: a.id
  }, a, {
    onClick: () => onOpenArticle(a)
  }))))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--surface-inverse)",
      padding: "var(--space-11) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    tone: "dark",
    kicker: "Signage-Report 2026",
    title: "Der Stand am Standort \xD6sterreich",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "inverse",
      size: "sm"
    }, "Report laden")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: "var(--space-9)",
      marginTop: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    tone: "dark",
    value: "38",
    unit: "%",
    label: "der heimischen H\xE4ndler planen KI-gesteuerte Screens bis 2027.",
    source: "Platzhalterwert"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    tone: "dark",
    value: "1.240",
    label: "Signage-Fl\xE4chen im \xF6sterreichischen Test-Panel.",
    source: "Platzhalterwert"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    tone: "dark",
    value: "7",
    unit: "Min.",
    label: "durchschnittliche Lesezeit des Vorsprung-Briefs.",
    source: "Platzhalterwert"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    tone: "dark",
    value: "61",
    unit: "%",
    label: "sehen fehlendes Know-how als gr\xF6\xDFte H\xFCrde.",
    source: "Platzhalterwert"
  })))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-12) var(--space-8)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1.6fr",
      gap: "var(--space-10)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "lv-kicker"
  }, "Vorsprung im Gespr\xE4ch"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--size-38)"
    }
  }, "Die Stimmen des Wandels"), /*#__PURE__*/React.createElement("p", {
    className: "lv-lead",
    style: {
      fontSize: "var(--size-18)"
    }
  }, "20 bis 30 Minuten mit Entscheiderinnen, KI-Entwicklern und Signage-Profis aus \xD6sterreich."), /*#__PURE__*/React.createElement(MediaFrame, {
    ratio: "4 / 3",
    tone: "dark",
    label: "Podcast-Artwork"
  }), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    onClick: () => onNavigate("podcast")
  }, "Alle Folgen")), /*#__PURE__*/React.createElement("div", null, window.EPISODES.map(e => /*#__PURE__*/React.createElement(EpisodeCard, _extends({
    key: e.number
  }, e, {
    onPlay: () => onNavigate("podcast")
  })))))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-8) var(--space-12)"
    }
  }, /*#__PURE__*/React.createElement(NewsletterSignup, {
    onSubmit: () => onNavigate("netzwerk")
  })));
}
Object.assign(window, {
  HomeScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/plattform/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/plattform/NetzwerkScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  SectionHeading,
  EventCard,
  NewsletterSignup,
  Dialog,
  Toast,
  Button,
  Input,
  Select,
  Checkbox,
  Radio,
  Card,
  StatBlock,
  Tabs,
  Badge
} = window.LDV;
function NetzwerkScreen() {
  const [dialog, setDialog] = React.useState(null);
  const [toast, setToast] = React.useState(false);
  const [rolle, setRolle] = React.useState("anwender");
  const [consent, setConsent] = React.useState(true);
  const [mode, setMode] = React.useState("alle");
  const events = mode === "alle" ? window.EVENTS : window.EVENTS.filter(e => mode === "digital" ? e.format === "Digital" : e.format !== "Digital");
  return /*#__PURE__*/React.createElement("main", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-10) var(--space-8) var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    kicker: "Das Netzwerk",
    title: "Der B2B-Knotenpunkt",
    description: "Die Br\xFCcke zwischen Angebot und Nachfrage: Newsletter, LinkedIn-Community und Formate in Wien, Linz, Salzburg, Graz und Innsbruck."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "var(--space-9)",
      marginTop: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    value: "2.400",
    label: "Abonnent:innen des Vorsprung-Briefs.",
    source: "Platzhalterwert"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "14",
    label: "Roundtables und Lunches seit dem Start.",
    source: "Platzhalterwert"
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "5",
    label: "Wirtschaftszentren mit eigenem Format.",
    source: "Wien, Linz, Salzburg, Graz, Innsbruck"
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-8) var(--space-11)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.5fr 1fr",
      gap: "var(--space-10)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHeading, {
    kicker: "Events & Formate",
    title: "N\xE4chste Termine",
    action: /*#__PURE__*/React.createElement(Tabs, {
      variant: "pill",
      value: mode,
      onChange: setMode,
      items: [{
        value: "alle",
        label: "Alle"
      }, {
        value: "digital",
        label: "Digital"
      }, {
        value: "vorort",
        label: "Vor Ort"
      }]
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)",
      marginTop: "var(--space-8)"
    }
  }, events.map(e => /*#__PURE__*/React.createElement(EventCard, _extends({
    key: e.title
  }, e, {
    onRegister: () => setDialog(e)
  }))))), /*#__PURE__*/React.createElement(Card, {
    tone: "sunken",
    padding: "var(--space-8)",
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "lv-kicker"
  }, "Partner werden"), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontSize: "var(--size-25)"
    }
  }, "Sichtbar als Expertin, nicht als Werbefl\xE4che"), /*#__PURE__*/React.createElement("p", {
    className: "lv-prose",
    style: {
      fontSize: "var(--size-16)"
    }
  }, "Partner-Beitr\xE4ge, Podcast-Auftritte und Event-Sponsoring \u2014 f\xFCr Tech-Anbieter und Agenturen, die im \xF6sterreichischen Markt Autorit\xE4t aufbauen wollen."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Firma",
    placeholder: "Firmenname"
  }), /*#__PURE__*/React.createElement(Select, {
    label: "Rolle im Markt",
    options: ["Technologieanbieter", "Agentur", "Systemintegrator", "Sonstiges"]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(Radio, {
    name: "rolle",
    label: "Anwender",
    description: "Handel, Tourismus, Industrie",
    checked: rolle === "anwender",
    onChange: () => setRolle("anwender")
  }), /*#__PURE__*/React.createElement(Radio, {
    name: "rolle",
    label: "L\xF6sungsanbieter",
    description: "Tech & Agenturen",
    checked: rolle === "anbieter",
    onChange: () => setRolle("anbieter")
  })), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Mediadaten zusenden",
    description: "PDF mit Reichweiten und Formaten.",
    checked: consent,
    onChange: () => setConsent(!consent)
  }), /*#__PURE__*/React.createElement(Button, {
    fullWidth: true,
    onClick: () => setToast(true)
  }, "Anfrage senden"))))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-8) var(--space-12)"
    }
  }, /*#__PURE__*/React.createElement(NewsletterSignup, {
    onSubmit: () => setToast(true)
  })), /*#__PURE__*/React.createElement(Dialog, {
    open: !!dialog,
    title: "Platz sichern",
    description: dialog ? `${dialog.title} · ${dialog.day}. ${dialog.month} · ${dialog.time}` : "",
    onClose: () => setDialog(null),
    footer: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: () => setDialog(null)
    }, "Abbrechen"), /*#__PURE__*/React.createElement(Button, {
      onClick: () => {
        setDialog(null);
        setToast(true);
      }
    }, "Anmelden"))
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Name",
    placeholder: "Vor- und Nachname"
  }), /*#__PURE__*/React.createElement(Input, {
    label: "E-Mail",
    type: "email",
    placeholder: "ihre@firma.at",
    required: true
  }), /*#__PURE__*/React.createElement(Checkbox, {
    label: "Teilnehmerliste vorab erhalten",
    checked: consent,
    onChange: () => setConsent(!consent)
  }))), toast && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "fixed",
      right: 24,
      bottom: 24,
      zIndex: 70
    }
  }, /*#__PURE__*/React.createElement(Toast, {
    tone: "success",
    title: "Anmeldung best\xE4tigt",
    message: "Der Kalendereintrag ist unterwegs.",
    onClose: () => setToast(false)
  })));
}
Object.assign(window, {
  NetzwerkScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/plattform/NetzwerkScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/plattform/PodcastScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  EpisodeCard,
  SectionHeading,
  Button,
  IconButton,
  Badge,
  MediaFrame,
  Tabs,
  PullQuote
} = window.LDV;
function PodcastScreen() {
  const [playing, setPlaying] = React.useState(null);
  const [tab, setTab] = React.useState("folgen");
  const current = window.EPISODES.find(e => e.number === playing);
  return /*#__PURE__*/React.createElement("main", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--surface-inverse)",
      color: "var(--text-inverse)",
      padding: "var(--space-12) 0 var(--space-11)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "0 var(--space-8)",
      display: "grid",
      gridTemplateColumns: "1.5fr 1fr",
      gap: "var(--space-11)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "lv-kicker",
    style: {
      color: "var(--rot-400)"
    }
  }, "Der Podcast"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: "var(--size-72)",
      color: "var(--text-inverse)"
    }
  }, "Vorsprung", /*#__PURE__*/React.createElement("br", null), "im Gespr\xE4ch"), /*#__PURE__*/React.createElement("p", {
    className: "lv-lead",
    style: {
      color: "var(--text-inverse-muted)",
      maxWidth: 520
    }
  }, "20 bis 30 Minuten mit CMOs, Innovation-Leadern, KI-Entwickler:innen und Digital-Signage-Expert:innen aus \xD6sterreich. Alle zwei Wochen, donnerstags."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-4)",
      alignItems: "center",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "inverse",
    iconLeft: /*#__PURE__*/React.createElement(window.LDV.Icon, {
      name: "play",
      size: 16
    }),
    onClick: () => setPlaying(12)
  }, "Aktuelle Folge"), /*#__PURE__*/React.createElement(Badge, {
    tone: "inverse",
    style: {
      border: "1px solid rgba(255,255,255,0.22)"
    }
  }, "Spotify"), /*#__PURE__*/React.createElement(Badge, {
    tone: "inverse",
    style: {
      border: "1px solid rgba(255,255,255,0.22)"
    }
  }, "Apple Podcasts"), /*#__PURE__*/React.createElement(Badge, {
    tone: "inverse",
    style: {
      border: "1px solid rgba(255,255,255,0.22)"
    }
  }, "YouTube"))), /*#__PURE__*/React.createElement(MediaFrame, {
    ratio: "1 / 1",
    tone: "dark",
    label: "Podcast-Artwork",
    style: {
      border: "1px solid var(--border-inverse)"
    }
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-11) var(--space-8) var(--space-12)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    kicker: "Alle Folgen",
    title: "Episoden",
    description: "Aus jeder Folge entstehen Video-Snacks f\xFCr LinkedIn, YouTube Shorts und TikTok.",
    action: /*#__PURE__*/React.createElement(Button, {
      variant: "link"
    }, "Gast werden")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "var(--space-8) 0 var(--space-7)"
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    variant: "pill",
    value: tab,
    onChange: setTab,
    items: [{
      value: "folgen",
      label: "Alle"
    }, {
      value: "retail",
      label: "Retail"
    }, {
      value: "tourismus",
      label: "Tourismus"
    }]
  })), /*#__PURE__*/React.createElement("div", null, window.EPISODES.map(e => /*#__PURE__*/React.createElement(EpisodeCard, _extends({
    key: e.number
  }, e, {
    playing: playing === e.number,
    onPlay: () => setPlaying(playing === e.number ? null : e.number)
  }))), [9, 8, 7].map((n, i) => /*#__PURE__*/React.createElement(EpisodeCard, {
    key: n,
    number: n,
    title: ["Wie viel Screen braucht ein Hotel?", "Vom Plakat zum Datenpunkt", "Signage in der Werkshalle"][i],
    guest: ["Lena Wimmer", "Thomas Aigner", "Bernd Steiner"][i],
    role: ["Hoteldirektorin, Kitzbühel", "Head of Retail Media", "Werksleiter, Steyr"][i],
    duration: ["22 Min.", "28 Min.", "25 Min."][i],
    date: ["20. Juni", "13. Juni", "06. Juni"][i],
    playing: playing === n,
    onPlay: () => setPlaying(playing === n ? null : n)
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-10)",
      display: "grid",
      gridTemplateColumns: "1.2fr 1fr",
      gap: "var(--space-10)",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(PullQuote, {
    quote: "Wir haben Screens gekauft und Content vergessen. Beim zweiten Versuch war es umgekehrt.",
    attribution: "Lena Wimmer",
    role: "Hoteldirektorin, Kitzb\xFChel"
  }), /*#__PURE__*/React.createElement(MediaFrame, {
    ratio: "16 / 9",
    label: "Video-Snack \xB7 0:42",
    overlay: /*#__PURE__*/React.createElement("span", {
      style: {
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--protect-bottom)"
      }
    }, /*#__PURE__*/React.createElement(IconButton, {
      icon: "play",
      label: "Snack abspielen",
      variant: "solid",
      round: true,
      size: "lg"
    }))
  }))), current && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "sticky",
      bottom: 0,
      zIndex: 40,
      background: "var(--surface-inverse)",
      borderTop: "1px solid var(--border-inverse)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-5) var(--space-8)",
      display: "flex",
      alignItems: "center",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    icon: "pause",
    label: "Pause",
    variant: "inverse",
    round: true,
    onClick: () => setPlaying(null)
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2,
      minWidth: 240
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--size-14)",
      fontWeight: 700,
      color: "var(--text-inverse)"
    }
  }, current.title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-ui)",
      fontSize: "var(--size-12)",
      color: "var(--text-inverse-muted)"
    }
  }, "Folge ", current.number, " \xB7 ", current.guest)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      color: "var(--text-inverse-muted)"
    }
  }, "04:12"), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      height: 3,
      background: "rgba(255,255,255,0.16)",
      borderRadius: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "18%",
      height: 3,
      background: "var(--rot-500)",
      borderRadius: 2
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "var(--size-11)",
      color: "var(--text-inverse-muted)"
    }
  }, current.duration)), /*#__PURE__*/React.createElement(IconButton, {
    icon: "download",
    label: "Herunterladen",
    variant: "inverse"
  }))));
}
Object.assign(window, {
  PodcastScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/plattform/PodcastScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/plattform/ThemenScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  SectionHeading,
  ArticleCard,
  Tabs,
  Tag,
  Select,
  Button
} = window.LDV;
function ThemenScreen({
  onOpenArticle,
  filter,
  setFilter
}) {
  const [sort, setSort] = React.useState("neu");
  const [tab, setTab] = React.useState("artikel");
  const list = filter === "Alle Themen" ? window.ARTICLES : window.ARTICLES.filter(a => a.topic === filter);
  const shown = sort === "neu" ? list : [...list].reverse();
  return /*#__PURE__*/React.createElement("main", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "var(--space-10) var(--space-8) var(--space-12)"
    }
  }, /*#__PURE__*/React.createElement(SectionHeading, {
    kicker: "Das Magazin",
    title: "Wissens-Hub",
    description: "Case Studies, Marktanalysen, Interviews und Trendberichte \u2014 \xFCbersetzt in wirtschaftlichen Nutzen."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-9)"
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    value: tab,
    onChange: setTab,
    items: [{
      value: "artikel",
      label: "Artikel",
      count: window.ARTICLES.length
    }, {
      value: "reports",
      label: "Reports & Whitepaper",
      count: 4
    }, {
      value: "interviews",
      label: "Interviews",
      count: 9
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "var(--space-8)",
      margin: "var(--space-7) 0 var(--space-9)",
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-3)",
      flexWrap: "wrap"
    }
  }, window.TOPICS.map(t => /*#__PURE__*/React.createElement(Tag, {
    key: t,
    label: t,
    active: t === filter,
    onClick: () => setFilter(t)
  }))), /*#__PURE__*/React.createElement(Select, {
    value: sort,
    onChange: e => setSort(e.target.value),
    options: [{
      value: "neu",
      label: "Neueste zuerst"
    }, {
      value: "alt",
      label: "Älteste zuerst"
    }],
    style: {
      width: 200
    }
  })), tab === "artikel" ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "var(--space-10) var(--space-9)"
    }
  }, shown.map(a => /*#__PURE__*/React.createElement(ArticleCard, _extends({
    key: a.id
  }, a, {
    onClick: () => onOpenArticle(a)
  })))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "var(--space-6)",
      padding: "var(--space-10) 0",
      borderTop: "1px solid var(--border-hairline)"
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "lv-lead"
  }, "In dieser Ansicht liegen noch keine Inhalte vor \u2014 die Rubrik wurde im Briefing genannt, aber nicht ausgearbeitet."), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm",
    onClick: () => setTab("artikel")
  }, "Zur\xFCck zu den Artikeln")));
}
Object.assign(window, {
  ThemenScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/plattform/ThemenScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/vorsprung-brief/BriefScreen.jsx
try { (() => {
const {
  Badge,
  Button,
  MediaFrame
} = window.LandDesVorsprungsDesignSystem_44837b;
const S = {
  wrap: {
    background: "var(--paper-100)",
    padding: "32px 0",
    minHeight: "100%"
  },
  sheet: {
    width: 640,
    margin: "0 auto",
    background: "var(--surface-card)",
    border: "1px solid var(--border-hairline)"
  },
  pad: {
    padding: "28px 36px"
  },
  kicker: {
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "var(--text-accent)"
  },
  meta: {
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "var(--text-muted)"
  },
  h: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    letterSpacing: "-0.03em",
    color: "var(--text-strong)",
    lineHeight: 1.12
  },
  prose: {
    fontFamily: "var(--font-serif)",
    fontSize: 16,
    lineHeight: 1.62,
    color: "var(--text-body)"
  },
  rule: {
    borderTop: "2px solid var(--border-strong)"
  },
  hair: {
    borderTop: "1px solid var(--border-hairline)"
  }
};
function Wordmark() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      width: 8,
      height: 34
    }
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      flex: 1,
      background: "var(--rot-500)"
    }
  }), /*#__PURE__*/React.createElement("i", {
    style: {
      flex: 1,
      background: "#fff"
    }
  }), /*#__PURE__*/React.createElement("i", {
    style: {
      flex: 1,
      background: "var(--rot-500)"
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      textTransform: "uppercase",
      letterSpacing: "-0.035em",
      fontSize: 15,
      lineHeight: 1.02,
      color: "var(--paper-050)"
    }
  }, "Land des", /*#__PURE__*/React.createElement("br", null), "Vorsprungs"));
}
function BriefScreen() {
  const items = [{
    k: "01 · Retail",
    t: "Interspar Salzburg lässt Preise vom Modell ausspielen",
    b: "Zwölf Filialen nach vier Wochen Test. Was das Marketing dafür abgegeben hat."
  }, {
    k: "02 · Tourismus",
    t: "Zillertal verteilt Gäste per Display über den Tag",
    b: "Besucherlenkung statt Saisonverlängerung — mit erstaunlich einfachen Regeln."
  }, {
    k: "03 · Zahl der Woche",
    t: "38 % planen KI-gesteuerte Screens bis 2027",
    b: "Aber nur 12 % haben Budget dafür freigegeben. (Platzhalterwerte)"
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: S.wrap
  }, /*#__PURE__*/React.createElement("div", {
    style: S.sheet
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-inverse)",
      padding: "22px 36px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement(Wordmark, null), /*#__PURE__*/React.createElement("span", {
    style: {
      ...S.meta,
      color: "rgba(255,255,255,0.56)"
    }
  }, "Ausgabe 31 \xB7 23. Juli 2026")), /*#__PURE__*/React.createElement("div", {
    style: {
      ...S.pad,
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: S.kicker
  }, "Der Vorsprung-Brief"), /*#__PURE__*/React.createElement("h1", {
    style: {
      ...S.h,
      fontSize: 34,
      margin: 0
    }
  }, "Wenn der Screen den Preis kennt"), /*#__PURE__*/React.createElement("p", {
    style: {
      ...S.prose,
      fontSize: 18,
      color: "var(--text-secondary)"
    }
  }, "Guten Morgen, diese Woche: automatisierte Preisfl\xE4chen im Handel, Besucherlenkung im Zillertal und drei Termine, die sich lohnen. Lesezeit: 7 Minuten.")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 36px 28px"
    }
  }, /*#__PURE__*/React.createElement(MediaFrame, {
    ratio: "16 / 8",
    label: "Bildfl\xE4che \xB7 Aufmacher"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "0 36px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: S.rule
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "18px 0 6px",
      ...S.kicker
    }
  }, "Drei Dinge"), items.map((i, n) => /*#__PURE__*/React.createElement("div", {
    key: i.t,
    style: {
      ...S.hair,
      padding: "18px 0",
      display: "flex",
      flexDirection: "column",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: S.meta
  }, i.k), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      ...S.h,
      fontSize: 21,
      textDecoration: "none"
    }
  }, i.t), /*#__PURE__*/React.createElement("p", {
    style: {
      ...S.prose,
      margin: 0
    }
  }, i.b), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 13,
      fontWeight: 600,
      color: "var(--rot-500)",
      textDecoration: "underline",
      textUnderlineOffset: 3
    }
  }, "Weiterlesen \u2192")))), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: "10px 36px 28px",
      background: "var(--surface-sunken)",
      border: "1px solid var(--border-hairline)",
      padding: 24,
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "data"
  }, "Digital"), /*#__PURE__*/React.createElement("span", {
    style: S.meta
  }, "02. Oktober \xB7 16:00")), /*#__PURE__*/React.createElement("span", {
    style: {
      ...S.h,
      fontSize: 21
    }
  }, "Roundtable: KI im Tourismus"), /*#__PURE__*/React.createElement("p", {
    style: {
      ...S.prose,
      margin: 0,
      fontSize: 15
    }
  }, "Eine Stunde, vier G\xE4ste, keine Folien. F\xFCr Anwender aus Hotellerie und Regionen."), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "Platz sichern"))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-inverse)",
      padding: "26px 36px",
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...S.kicker,
      color: "var(--rot-400)"
    }
  }, "Weitersagen"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-serif)",
      fontSize: 15,
      lineHeight: 1.6,
      color: "var(--text-inverse-muted)",
      margin: 0
    }
  }, "Kennen Sie jemanden, der Screens betreibt und \xFCber KI nachdenkt? Leiten Sie diesen Brief weiter."), /*#__PURE__*/React.createElement("div", {
    style: {
      ...S.meta,
      color: "rgba(255,255,255,0.42)",
      marginTop: 10
    }
  }, "Land des Vorsprungs \xB7 Wien \xB7 ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "rgba(255,255,255,0.62)"
    }
  }, "Abmelden"), " \xB7 ", /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: "rgba(255,255,255,0.62)"
    }
  }, "Impressum")))));
}
Object.assign(window, {
  BriefScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/vorsprung-brief/BriefScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.ArticleCard = __ds_scope.ArticleCard;

__ds_ns.EpisodeCard = __ds_scope.EpisodeCard;

__ds_ns.EventCard = __ds_scope.EventCard;

__ds_ns.MediaFrame = __ds_scope.MediaFrame;

__ds_ns.NewsletterSignup = __ds_scope.NewsletterSignup;

__ds_ns.PullQuote = __ds_scope.PullQuote;

__ds_ns.SectionHeading = __ds_scope.SectionHeading;

__ds_ns.StatBlock = __ds_scope.StatBlock;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Textarea = __ds_scope.Textarea;

__ds_ns.Breadcrumb = __ds_scope.Breadcrumb;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
