import type { ColorPresetName } from "./presets";

export type ColorScale = {
  background: string;
  foreground: string;
  card: string;
  "card-foreground": string;
  popover: string;
  "popover-foreground": string;
  primary: string;
  "primary-foreground": string;
  secondary: string;
  "secondary-foreground": string;
  muted: string;
  "muted-foreground": string;
  accent: string;
  "accent-foreground": string;
  destructive: string;
  "destructive-foreground": string;
  success: string;
  border: string;
  input: string;
  ring: string;
  highlight: string;
  surface: string;
  whatsapp: string;
  "whatsapp-foreground": string;
};

export type Tokens = {
  colors: { light: ColorScale; dark: ColorScale };
  radius: string;
  shadow: { light: Record<"sm" | "md" | "lg", string>; dark: Record<"sm" | "md" | "lg", string> };
  spacing: {
    unit: string;
    section: string;
    sectionSm: string;
    container: string;
    gutter: string;
    header: string;
  };
  og: { from: string; to: string; text: string };
  motion: {
    durationFast: string;
    durationBase: string;
    easing: string;
  };
};

type PresetOverride = {
  light: Partial<ColorScale>;
  dark: Partial<ColorScale>;
  og: Tokens["og"];
};

export const COLOR_PRESETS: Record<ColorPresetName, PresetOverride> = {
  saffron: {
    light: {
      background: "oklch(0.992 0.004 75)",
      foreground: "oklch(0.21 0.025 45)",
      primary: "oklch(0.50 0.16 40)",
      "primary-foreground": "oklch(0.99 0 0)",
      secondary: "oklch(0.955 0.016 70)",
      "secondary-foreground": "oklch(0.26 0.04 42)",
      accent: "oklch(0.945 0.028 65)",
      "accent-foreground": "oklch(0.26 0.05 40)",
      ring: "oklch(0.52 0.16 40)",
      highlight: "oklch(0.50 0.16 40)",
      surface: "oklch(0.972 0.01 72)",
      border: "oklch(0.90 0.015 68)",
      input: "oklch(0.87 0.018 68)",
    },
    dark: {
      background: "oklch(0.165 0.018 42)",
      foreground: "oklch(0.96 0.006 70)",
      card: "oklch(0.205 0.022 42)",
      "card-foreground": "oklch(0.96 0.006 70)",
      popover: "oklch(0.205 0.022 42)",
      "popover-foreground": "oklch(0.96 0.006 70)",
      primary: "oklch(0.73 0.15 48)",
      "primary-foreground": "oklch(0.18 0.03 40)",
      secondary: "oklch(0.26 0.025 44)",
      "secondary-foreground": "oklch(0.96 0.006 70)",
      accent: "oklch(0.28 0.032 45)",
      "accent-foreground": "oklch(0.96 0.006 70)",
      ring: "oklch(0.73 0.15 48)",
      highlight: "oklch(0.78 0.14 50)",
      surface: "oklch(0.195 0.02 42)",
    },
    og: { from: "#9a3412", to: "#d97706", text: "#ffffff" },
  },
  alpine: {
    light: {
      background: "oklch(0.992 0.003 165)",
      foreground: "oklch(0.20 0.025 170)",
      primary: "oklch(0.43 0.12 162)",
      "primary-foreground": "oklch(0.99 0 0)",
      secondary: "oklch(0.955 0.014 165)",
      "secondary-foreground": "oklch(0.24 0.04 165)",
      accent: "oklch(0.94 0.024 162)",
      "accent-foreground": "oklch(0.24 0.04 165)",
      ring: "oklch(0.46 0.12 162)",
      highlight: "oklch(0.44 0.12 162)",
      surface: "oklch(0.972 0.008 165)",
      border: "oklch(0.90 0.012 165)",
      input: "oklch(0.87 0.015 165)",
    },
    dark: {
      background: "oklch(0.165 0.018 168)",
      foreground: "oklch(0.96 0.006 165)",
      card: "oklch(0.205 0.022 168)",
      "card-foreground": "oklch(0.96 0.006 165)",
      popover: "oklch(0.205 0.022 168)",
      "popover-foreground": "oklch(0.96 0.006 165)",
      primary: "oklch(0.72 0.12 162)",
      "primary-foreground": "oklch(0.18 0.03 165)",
      secondary: "oklch(0.26 0.024 168)",
      "secondary-foreground": "oklch(0.96 0.006 165)",
      accent: "oklch(0.28 0.03 168)",
      "accent-foreground": "oklch(0.96 0.006 165)",
      ring: "oklch(0.72 0.12 162)",
      highlight: "oklch(0.76 0.11 162)",
      surface: "oklch(0.195 0.02 168)",
    },
    og: { from: "#064e3b", to: "#059669", text: "#ffffff" },
  },
  indigo: {
    light: {
      background: "oklch(0.995 0.002 260)",
      foreground: "oklch(0.21 0.03 262)",
      primary: "oklch(0.46 0.17 262)",
      "primary-foreground": "oklch(0.99 0 0)",
      secondary: "oklch(0.96 0.012 260)",
      "secondary-foreground": "oklch(0.26 0.05 262)",
      accent: "oklch(0.945 0.025 260)",
      "accent-foreground": "oklch(0.26 0.05 262)",
      ring: "oklch(0.50 0.17 262)",
      highlight: "oklch(0.48 0.16 262)",
      surface: "oklch(0.974 0.008 260)",
      border: "oklch(0.905 0.01 260)",
      input: "oklch(0.875 0.014 260)",
    },
    dark: {
      background: "oklch(0.17 0.02 262)",
      foreground: "oklch(0.96 0.005 260)",
      card: "oklch(0.21 0.025 262)",
      "card-foreground": "oklch(0.96 0.005 260)",
      popover: "oklch(0.21 0.025 262)",
      "popover-foreground": "oklch(0.96 0.005 260)",
      primary: "oklch(0.74 0.13 260)",
      "primary-foreground": "oklch(0.19 0.04 262)",
      secondary: "oklch(0.27 0.03 262)",
      "secondary-foreground": "oklch(0.96 0.005 260)",
      accent: "oklch(0.29 0.035 262)",
      "accent-foreground": "oklch(0.96 0.005 260)",
      ring: "oklch(0.74 0.13 260)",
      highlight: "oklch(0.78 0.12 260)",
      surface: "oklch(0.2 0.022 262)",
    },
    og: { from: "#1e1b4b", to: "#4338ca", text: "#ffffff" },
  },
};

export const tokens: Tokens = {
  colors: {
    light: {
      background: "oklch(0.992 0.004 75)",
      foreground: "oklch(0.21 0.025 45)",
      card: "oklch(1 0 0)",
      "card-foreground": "oklch(0.21 0.025 45)",
      popover: "oklch(1 0 0)",
      "popover-foreground": "oklch(0.21 0.025 45)",
      primary: "oklch(0.50 0.16 40)",
      "primary-foreground": "oklch(0.99 0 0)",
      secondary: "oklch(0.955 0.016 70)",
      "secondary-foreground": "oklch(0.26 0.04 42)",
      muted: "oklch(0.96 0.008 70)",
      "muted-foreground": "oklch(0.46 0.025 45)",
      accent: "oklch(0.945 0.028 65)",
      "accent-foreground": "oklch(0.26 0.05 40)",
      destructive: "oklch(0.55 0.21 27)",
      "destructive-foreground": "oklch(0.99 0 0)",
      success: "oklch(0.50 0.13 155)",
      border: "oklch(0.90 0.015 68)",
      input: "oklch(0.87 0.018 68)",
      ring: "oklch(0.52 0.16 40)",
      highlight: "oklch(0.50 0.16 40)",
      surface: "oklch(0.972 0.01 72)",
      whatsapp: "oklch(0.48 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
    dark: {
      background: "oklch(0.165 0.018 42)",
      foreground: "oklch(0.96 0.006 70)",
      card: "oklch(0.205 0.022 42)",
      "card-foreground": "oklch(0.96 0.006 70)",
      popover: "oklch(0.205 0.022 42)",
      "popover-foreground": "oklch(0.96 0.006 70)",
      primary: "oklch(0.73 0.15 48)",
      "primary-foreground": "oklch(0.18 0.03 40)",
      secondary: "oklch(0.26 0.025 44)",
      "secondary-foreground": "oklch(0.96 0.006 70)",
      muted: "oklch(0.245 0.02 42)",
      "muted-foreground": "oklch(0.75 0.02 65)",
      accent: "oklch(0.28 0.032 45)",
      "accent-foreground": "oklch(0.96 0.006 70)",
      destructive: "oklch(0.7 0.19 22)",
      "destructive-foreground": "oklch(0.2 0.04 42)",
      success: "oklch(0.72 0.15 155)",
      border: "oklch(1 0 0 / 0.1)",
      input: "oklch(1 0 0 / 0.16)",
      ring: "oklch(0.73 0.15 48)",
      highlight: "oklch(0.78 0.14 50)",
      surface: "oklch(0.195 0.02 42)",
      whatsapp: "oklch(0.48 0.13 150)",
      "whatsapp-foreground": "oklch(1 0 0)",
    },
  },
  radius: "0.75rem",
  shadow: {
    light: {
      sm: "0 1px 2px 0 oklch(0.21 0.03 45 / 0.06)",
      md: "0 4px 12px -2px oklch(0.21 0.03 45 / 0.08), 0 2px 4px -2px oklch(0.21 0.03 45 / 0.05)",
      lg: "0 16px 40px -8px oklch(0.21 0.03 45 / 0.14), 0 4px 8px -4px oklch(0.21 0.03 45 / 0.06)",
    },
    dark: {
      sm: "0 1px 2px 0 oklch(0 0 0 / 0.3)",
      md: "0 4px 12px -2px oklch(0 0 0 / 0.4)",
      lg: "0 16px 40px -8px oklch(0 0 0 / 0.5)",
    },
  },
  spacing: {
    unit: "0.25rem",
    section: "clamp(3.5rem, 8vw, 6rem)",
    sectionSm: "clamp(2.5rem, 5vw, 4rem)",
    container: "76rem",
    gutter: "clamp(1rem, 4vw, 2rem)",
    header: "4rem",
  },
  og: { from: "#9a3412", to: "#d97706", text: "#ffffff" },
  motion: {
    durationFast: "150ms",
    durationBase: "300ms",
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
};

export function resolveTokens(preset: ColorPresetName = "saffron"): Tokens {
  const override = COLOR_PRESETS[preset];
  return {
    ...tokens,
    colors: {
      light: { ...tokens.colors.light, ...override.light },
      dark: { ...tokens.colors.dark, ...override.dark },
    },
    og: override.og,
  };
}

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([name, value]) => `--${name}:${value};`)
    .join("");
}

/** Serialise tokens to CSS custom properties for :root (light) and .dark. */
export function tokensToCss(t: Tokens = tokens): string {
  const shared = {
    radius: t.radius,
    "wt-spacing": t.spacing.unit,
    "wt-section": t.spacing.section,
    "wt-section-sm": t.spacing.sectionSm,
    "wt-container": t.spacing.container,
    "wt-gutter": t.spacing.gutter,
    "wt-header": t.spacing.header,
    "wt-duration-fast": t.motion.durationFast,
    "wt-duration-base": t.motion.durationBase,
    "wt-easing": t.motion.easing,
  };
  const shadows = (s: Tokens["shadow"]["light"]) => ({
    "wt-shadow-sm": s.sm,
    "wt-shadow-md": s.md,
    "wt-shadow-lg": s.lg,
  });

  return (
    `:root{color-scheme:light;${declarations({ ...shared, ...t.colors.light, ...shadows(t.shadow.light) })}}` +
    `.dark{color-scheme:dark;${declarations({ ...t.colors.dark, ...shadows(t.shadow.dark) })}}`
  );
}
