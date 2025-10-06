
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import PromptForm from './components/PromptForm';
import ImagePreview from './components/ImagePreview';
import ImageEditor from './components/ImageEditor';
import { generateThumbnail } from './services/geminiService';
import { GenerationOptions, StylePreset, AspectRatio } from './types';

const App: React.FC = () => {
    const [lastOptions, setLastOptions] = useState<GenerationOptions>({
        prompt: "A futuristic cityscape at sunset, with flying cars and neon signs.",
        negativePrompt: "blurry, text, watermark, ugly",
        aspectRatio: '16:9' as AspectRatio,
        style: StylePreset.Cinematic,
    });
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isEditing, setIsEditing] = useState<boolean>(false);

    const handleGenerate = useCallback(async (options: GenerationOptions) => {
        setIsGenerating(true);
        setError(null);
        setLastOptions(options);
        try {
            const imageUrl = await generateThumbnail(options);
            setGeneratedImage(imageUrl);
        } catch (err) {
            setError(err instanceof Error ? err.message : "An unknown error occurred.");
            setGeneratedImage(null);
        } finally {
            setIsGenerating(false);
        }
    }, []);

    const handleRegenerate = useCallback(() => {
        handleGenerate(lastOptions);
    }, [handleGenerate, lastOptions]);
    
    const handleEdit = () => {
        if(generatedImage) {
            setIsEditing(true);
        }
    };
    
    const handleFinishEditing = (editedImageUrl: string | null) => {
        if (editedImageUrl) {
            setGeneratedImage(editedImageUrl);
        }
        setIsEditing(false);
    };

    const handleUpload = (file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const dataUrl = e.target?.result as string;
            setGeneratedImage(dataUrl);
            setError(null);
            setIsEditing(true); // Go directly to editor after upload
        };
        reader.onerror = () => {
            setError("Failed to read the uploaded file.");
        };
        reader.readAsDataURL(file);
    };
    
    return (
        <div className="bg-gray-900 text-white min-h-screen font-sans">
            <main className="container mx-auto px-4 py-8 sm:py-12">
                {isEditing && generatedImage ? (
                    <ImageEditor imageDataUrl={generatedImage} onFinish={handleFinishEditing} />
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        <div className="space-y-8">
                            <Header />
                            <PromptForm isGenerating={isGenerating} onSubmit={handleGenerate} />
                        </div>
                        <div className="lg:sticky lg:top-12">
                            <ImagePreview
                                imageUrl={generatedImage}
                                isLoading={isGenerating}
                                error={error}
                                onRegenerate={handleRegenerate}
                                onEdit={handleEdit}
                                onUpload={handleUpload}
                            />
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;
