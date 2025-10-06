
import { GoogleGenAI } from "@google/genai";
import { GenerationOptions } from '../types';

export const generateThumbnail = async (options: GenerationOptions): Promise<string> => {
    // This should be handled by the environment, but for this example, we check it.
    if (!process.env.API_KEY) {
        throw new Error("API_KEY environment variable not set.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const { prompt, aspectRatio, negativePrompt, style } = options;

    const enhancedPrompt = `
        Create a viral, eye-catching, high-contrast thumbnail for online video content.
        Style: ${style}.
        Content: ${prompt}.
        ${negativePrompt ? `Negative Prompt (Elements to strictly avoid): ${negativePrompt}` : ''}
        The image must be extremely engaging and optimized for high click-through rates.
        Use bold visuals, clear subjects, and vibrant colors. It should feel professional and high-quality.
    `.trim();

    try {
        console.log(`Generating image with prompt: "${enhancedPrompt}" and aspect ratio: ${aspectRatio}`);
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: enhancedPrompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: aspectRatio,
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        } else {
            throw new Error("No image was generated. The response may have been blocked due to safety policies.");
        }
    } catch (error) {
        console.error("Error generating thumbnail:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate thumbnail. Reason: ${error.message}`);
        }
        throw new Error("An unknown error occurred while generating the thumbnail.");
    }
};
