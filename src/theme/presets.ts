export const COLOR_PRESET_NAMES = ["saffron", "alpine", "indigo"] as const;
export type ColorPresetName = (typeof COLOR_PRESET_NAMES)[number];
