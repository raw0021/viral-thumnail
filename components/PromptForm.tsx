
import React, { useState } from 'react';
import { GenerationOptions, AspectRatio, StylePreset } from '../types';
import { ASPECT_RATIOS, STYLE_PRESETS } from '../constants';
import { SparklesIcon } from './icons/SparklesIcon';

interface PromptFormProps {
    isGenerating: boolean;
    onSubmit: (options: GenerationOptions) => void;
}

const PromptForm: React.FC<PromptFormProps> = ({ isGenerating, onSubmit }) => {
    const [prompt, setPrompt] = useState<string>("A futuristic cityscape at sunset, with flying cars and neon signs.");
    const [negativePrompt, setNegativePrompt] = useState<string>("blurry, text, watermark, ugly");
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
    const [style, setStyle] = useState<StylePreset>(StylePreset.Cinematic);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt.trim() || isGenerating) return;
        onSubmit({ prompt, negativePrompt, aspectRatio, style });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
                    What's your thumbnail about?
                </label>
                <textarea
                    id="prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., A golden retriever puppy playing in a field of sunflowers"
                    className="w-full h-24 bg-gray-900 border-gray-700 rounded-md p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition"
                    required
                />
            </div>

            <div>
                <label htmlFor="negative-prompt" className="block text-sm font-medium text-gray-300 mb-2">
                    Negative Prompt (what to avoid)
                </label>
                <input
                    type="text"
                    id="negative-prompt"
                    value={negativePrompt}
                    onChange={(e) => setNegativePrompt(e.target.value)}
                    placeholder="e.g., blurry, text, watermark"
                    className="w-full bg-gray-900 border-gray-700 rounded-md p-3 text-sm focus:ring-indigo-500 focus:border-indigo-500 transition"
                />
            </div>

            <div>
                <span className="block text-sm font-medium text-gray-300 mb-2">Aspect Ratio</span>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {ASPECT_RATIOS.map(({ label, value }) => (
                        <button
                            key={value}
                            type="button"
                            onClick={() => setAspectRatio(value)}
                            className={`px-3 py-2 text-xs font-semibold rounded-md transition ${aspectRatio === value ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-700 hover:bg-gray-600'}`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <span className="block text-sm font-medium text-gray-300 mb-2">Style Preset</span>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {STYLE_PRESETS.map((preset) => (
                        <button
                            key={preset}
                            type="button"
                            onClick={() => setStyle(preset)}
                            className={`px-3 py-2 text-sm font-semibold rounded-md transition ${style === preset ? 'bg-indigo-600 text-white shadow-lg' : 'bg-gray-700 hover:bg-gray-600'}`}
                        >
                            {preset}
                        </button>
                    ))}
                </div>
            </div>

            <button
                type="submit"
                disabled={isGenerating || !prompt.trim()}
                className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold rounded-lg shadow-lg hover:from-purple-600 hover:to-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <SparklesIcon className={`w-6 h-6 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
                {isGenerating ? 'Generating...' : 'Generate Thumbnail'}
            </button>
        </form>
    );
};

export default PromptForm;
