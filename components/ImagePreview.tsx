
import React, { useRef } from 'react';
import { PencilIcon } from './icons/PencilIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { UploadIcon } from './icons/UploadIcon';

interface ImagePreviewProps {
    imageUrl: string | null;
    isLoading: boolean;
    error: string | null;
    onRegenerate: () => void;
    onEdit: () => void;
    onUpload: (file: File) => void;
}

const ImagePreview: React.FC<ImagePreviewProps> = ({ imageUrl, isLoading, error, onRegenerate, onEdit, onUpload }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            onUpload(file);
        }
    };

    const renderContent = () => {
        if (isLoading) {
            return (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                    <SparklesIcon className="w-16 h-16 animate-pulse text-indigo-400" />
                    <p className="mt-4 text-lg font-semibold">Generating your masterpiece...</p>
                    <p className="text-sm">This can take up to 30 seconds.</p>
                </div>
            );
        }

        if (error) {
            return (
                <div className="flex flex-col items-center justify-center h-full text-red-400 p-4 text-center">
                    <h3 className="text-lg font-bold">Generation Failed</h3>
                    <p className="text-sm mt-2">{error}</p>
                </div>
            );
        }

        if (imageUrl) {
            return <img src={imageUrl} alt="Generated thumbnail" className="w-full h-full object-contain" />;
        }

        return (
            <div className="flex flex-col items-center justify-center h-full text-gray-500">
                <p>Your generated thumbnail will appear here.</p>
            </div>
        );
    };

    return (
        <div className="space-y-4">
            <div className="relative w-full aspect-video bg-gray-900 rounded-lg shadow-lg overflow-hidden border-2 border-dashed border-gray-700">
                {renderContent()}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                    onClick={onRegenerate}
                    disabled={isLoading}
                    className="flex items-center justify-center w-full px-4 py-2 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <SparklesIcon className="w-5 h-5 mr-2" />
                    New Image
                </button>

                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/png, image/jpeg"
                    className="hidden"
                />
                <button
                    onClick={handleUploadClick}
                    disabled={isLoading}
                    className="flex items-center justify-center w-full px-4 py-2 bg-gray-700 text-white font-semibold rounded-lg hover:bg-gray-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <UploadIcon className="w-5 h-5 mr-2" />
                    Upload
                </button>

                <button
                    onClick={onEdit}
                    disabled={!imageUrl || isLoading}
                    className="flex items-center justify-center w-full px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <PencilIcon className="w-5 h-5 mr-2" />
                    Edit & Add Text
                </button>
            </div>
        </div>
    );
};

export default ImagePreview;
