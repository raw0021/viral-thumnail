import React, { useState, useRef, useEffect, useCallback } from 'react';
import { FilterOptions, TextOptions } from '../types';
import { FONT_OPTIONS, COLOR_PALETTE, SHADOW_COLOR_PALETTE } from '../constants';
import { ArrowLeftIcon } from './icons/ArrowLeftIcon';
import { DownloadIcon } from './icons/DownloadIcon';

interface ImageEditorProps {
    imageDataUrl: string;
    onFinish: (editedImageUrl: string | null) => void;
}

const ImageEditor: React.FC<ImageEditorProps> = ({ imageDataUrl, onFinish }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imageRef = useRef<HTMLImageElement | null>(null);
    const [filters, setFilters] = useState<FilterOptions>({ brightness: 100, contrast: 100, saturate: 100 });
    const [text, setText] = useState<TextOptions>({
        content: 'Your Text Here',
        font: FONT_OPTIONS[0].value,
        size: 80,
        color: '#FFFFFF',
        x: 50,
        y: 50,
        outlineWidth: 4,
        outlineColor: '#000000',
        shadowBlur: 8,
        shadowColor: 'rgba(0,0,0,0.75)',
        shadowOffsetX: 5,
        shadowOffsetY: 5,
    });

    const redrawCanvas = useCallback(() => {
        const canvas = canvasRef.current;
        const image = imageRef.current;
        if (!canvas || !image) return;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        ctx.filter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturate}%)`;
        ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
        
        ctx.filter = 'none';

        const canvasX = (text.x / 100) * canvas.width;
        const canvasY = (text.y / 100) * canvas.height;

        // Apply shadow
        ctx.shadowColor = text.shadowColor;
        ctx.shadowBlur = text.shadowBlur;
        ctx.shadowOffsetX = text.shadowOffsetX;
        ctx.shadowOffsetY = text.shadowOffsetY;

        // Font settings
        ctx.font = `${text.size}px ${text.font}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        
        // Apply outline (stroke)
        ctx.strokeStyle = text.outlineColor;
        ctx.lineWidth = text.outlineWidth;
        if (text.outlineWidth > 0) {
            ctx.strokeText(text.content, canvasX, canvasY);
        }

        // Apply fill
        ctx.fillStyle = text.color;
        ctx.fillText(text.content, canvasX, canvasY);

        // Reset shadow for good practice
        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;

    }, [filters, text]);
    
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.src = imageDataUrl;
        image.onload = () => {
            imageRef.current = image;
            const aspectRatio = image.width / image.height;
            const containerWidth = canvas.parentElement?.clientWidth || 800;
            canvas.width = containerWidth;
            canvas.height = containerWidth / aspectRatio;
            redrawCanvas();
        };
    }, [imageDataUrl, redrawCanvas]);

    useEffect(() => {
        redrawCanvas();
    }, [filters, text, redrawCanvas]);

    const handleDownload = () => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `thumbnail-edited-${Date.now()}.jpeg`;
        link.click();
        onFinish(dataUrl);
    };

    const handleFilterChange = (filter: keyof FilterOptions, value: string) => {
        setFilters(prev => ({ ...prev, [filter]: Number(value) }));
    };

    const handleTextChange = (field: keyof TextOptions, value: string | number) => {
        setText(prev => ({ ...prev, [field]: value }));
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                <canvas ref={canvasRef} className="w-full h-auto rounded-lg shadow-lg bg-gray-800" />
            </div>
            <div className="space-y-6 bg-gray-800/50 p-6 rounded-lg border border-gray-700 max-h-[80vh] overflow-y-auto">
                <div className="flex justify-between items-center">
                    <button onClick={() => onFinish(null)} className="flex items-center text-sm font-semibold text-gray-300 hover:text-white transition">
                        <ArrowLeftIcon className="w-5 h-5 mr-2" />
                        Back to Generator
                    </button>
                    <button onClick={handleDownload} className="flex items-center px-3 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow hover:bg-indigo-700 transition">
                        <DownloadIcon className="w-5 h-5 mr-2" />
                        Save & Download
                    </button>
                </div>
                
                {/* Filters */}
                <div>
                    <h3 className="text-lg font-bold mb-3">Adjustments</h3>
                    <div className="space-y-4">
                        <label className="block">
                            <span className="text-sm font-medium text-gray-300">Brightness</span>
                            <input type="range" min="0" max="200" value={filters.brightness} onChange={e => handleFilterChange('brightness', e.target.value)} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                        </label>
                         <label className="block">
                            <span className="text-sm font-medium text-gray-300">Contrast</span>
                            <input type="range" min="0" max="200" value={filters.contrast} onChange={e => handleFilterChange('contrast', e.target.value)} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                        </label>
                         <label className="block">
                            <span className="text-sm font-medium text-gray-300">Saturation</span>
                            <input type="range" min="0" max="200" value={filters.saturate} onChange={e => handleFilterChange('saturate', e.target.value)} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                        </label>
                    </div>
                </div>

                {/* Text */}
                <div>
                    <h3 className="text-lg font-bold mb-3 border-t border-gray-700 pt-4">Text Overlay</h3>
                    <div className="space-y-4">
                         <input type="text" value={text.content} onChange={e => handleTextChange('content', e.target.value)} className="w-full bg-gray-900 border-gray-600 rounded-md p-2 text-sm" placeholder="Your Text Here" />
                         <div>
                            <span className="text-sm font-medium text-gray-300 mb-2 block">Font</span>
                            <div className="grid grid-cols-2 gap-2">
                                {FONT_OPTIONS.map(font => (
                                    <button key={font.value} onClick={() => handleTextChange('font', font.value)} className={`px-2 py-1 text-sm rounded ${text.font === font.value ? 'bg-indigo-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>{font.label}</button>
                                ))}
                            </div>
                         </div>
                         <div>
                            <span className="text-sm font-medium text-gray-300 mb-2 block">Color</span>
                             <div className="flex flex-wrap gap-2">
                                {COLOR_PALETTE.map(color => (
                                    <button key={color} onClick={() => handleTextChange('color', color)} style={{ backgroundColor: color }} className={`w-8 h-8 rounded-full border-2 transition-transform ${text.color === color ? 'border-indigo-400 scale-110' : 'border-gray-600'}`}></button>
                                ))}
                            </div>
                         </div>
                         <label className="block">
                            <span className="text-sm font-medium text-gray-300">Size ({text.size}px)</span>
                            <input type="range" min="10" max="200" step="2" value={text.size} onChange={e => handleTextChange('size', Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                         </label>
                         
                        <div className="space-y-2 pt-4 mt-4 border-t border-gray-700">
                            <h4 className="text-md font-semibold text-gray-200">Outline</h4>
                            <label className="block">
                                <span className="text-sm font-medium text-gray-300">Width ({text.outlineWidth}px)</span>
                                <input type="range" min="0" max="20" value={text.outlineWidth} onChange={e => handleTextChange('outlineWidth', Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                            </label>
                            <div>
                                <span className="text-sm font-medium text-gray-300 mb-2 block">Color</span>
                                <div className="flex flex-wrap gap-2">
                                    {COLOR_PALETTE.map(color => (
                                        <button key={color} onClick={() => handleTextChange('outlineColor', color)} style={{ backgroundColor: color }} className={`w-8 h-8 rounded-full border-2 transition-transform ${text.outlineColor === color ? 'border-indigo-400 scale-110' : 'border-gray-600'}`}></button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4 pt-4 mt-4 border-t border-gray-700">
                            <h4 className="text-md font-semibold text-gray-200">Shadow</h4>
                            <label className="block">
                                <span className="text-sm font-medium text-gray-300">Blur ({text.shadowBlur}px)</span>
                                <input type="range" min="0" max="50" value={text.shadowBlur} onChange={e => handleTextChange('shadowBlur', Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                            </label>
                            <div className="grid grid-cols-2 gap-4">
                                <label className="block">
                                    <span className="text-sm font-medium text-gray-300">Offset X ({text.shadowOffsetX}px)</span>
                                    <input type="range" min="-25" max="25" value={text.shadowOffsetX} onChange={e => handleTextChange('shadowOffsetX', Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                                </label>
                                <label className="block">
                                    <span className="text-sm font-medium text-gray-300">Offset Y ({text.shadowOffsetY}px)</span>
                                    <input type="range" min="-25" max="25" value={text.shadowOffsetY} onChange={e => handleTextChange('shadowOffsetY', Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                                </label>
                            </div>
                             <div>
                                <span className="text-sm font-medium text-gray-300 mb-2 block">Color</span>
                                <div className="flex flex-wrap gap-2">
                                    {SHADOW_COLOR_PALETTE.map(color => (
                                        <button key={color} onClick={() => handleTextChange('shadowColor', color)} style={{ backgroundColor: color }} className={`w-8 h-8 rounded-full border-2 transition-transform ${text.shadowColor === color ? 'border-indigo-400 scale-110' : 'border-gray-600'}`}></button>
                                    ))}
                                </div>
                            </div>
                        </div>

                         <div className="grid grid-cols-2 gap-4 pt-4 mt-4 border-t border-gray-700">
                             <label className="block">
                                <span className="text-sm font-medium text-gray-300">X Position</span>
                                <input type="range" min="0" max="100" value={text.x} onChange={e => handleTextChange('x', Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                             </label>
                              <label className="block">
                                <span className="text-sm font-medium text-gray-300">Y Position</span>
                                <input type="range" min="0" max="100" value={text.y} onChange={e => handleTextChange('y', Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                             </label>
                         </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageEditor;
