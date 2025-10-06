export type AspectRatio = "16:9" | "1:1" | "9:16" | "4:3" | "3:4";

export enum StylePreset {
    Photorealistic = "Photorealistic",
    Cinematic = "Cinematic",
    Minimalist = "Minimalist",
    Cartoon = "Cartoon",
    Vibrant = "Vibrant Illustration"
}

export interface GenerationOptions {
    prompt: string;
    aspectRatio: AspectRatio;
    negativePrompt: string;
    style: StylePreset;
}

export interface TextOptions {
    content: string;
    font: string;
    size: number;
    color: string;
    x: number;
    y: number;
    outlineWidth: number;
    outlineColor: string;
    shadowBlur: number;
    shadowColor: string;
    shadowOffsetX: number;
    shadowOffsetY: number;
}

export interface FilterOptions {
    brightness: number;
    contrast: number;
    saturate: number;
}
