import { AspectRatio, StylePreset } from './types';

export const ASPECT_RATIOS: { label: string; value: AspectRatio }[] = [
    { label: "YouTube (16:9)", value: "16:9" },
    { label: "Square (1:1)", value: "1:1" },
    { label: "Portrait (9:16)", value: "9:16" },
    { label: "Classic (4:3)", value: "4:3" },
    { label: "Vertical (3:4)", value: "3:4" },
];

export const STYLE_PRESETS: StylePreset[] = [
    StylePreset.Photorealistic,
    StylePreset.Cinematic,
    StylePreset.Vibrant,
    StylePreset.Cartoon,
    StylePreset.Minimalist,
];

export const FONT_OPTIONS: { label: string, value: string }[] = [
    { label: "Impact", value: "Impact, sans-serif" },
    { label: "Anton", value: "Anton, sans-serif" },
    { label: "Bebas Neue", value: "Bebas Neue, cursive" },
    { label: "Oswald", value: "Oswald, sans-serif" },
];

export const COLOR_PALETTE: string[] = [
    "#FFFFFF",
    "#000000",
    "#FFD700",
    "#FF4500",
    "#00FF00",
    "#00BFFF",
];

export const SHADOW_COLOR_PALETTE: string[] = [
    "rgba(0,0,0,0.75)",
    "rgba(0,0,0,0.5)",
    "#000000",
    "#FFFFFF",
    "#FFD700",
];
