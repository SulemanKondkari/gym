"use client";

import React, { useState, useRef, useCallback, useEffect } from 'react';

interface ImageComparisonProps {
  beforeImage: string;
  afterImage: string;
  altBefore?: string;
  altAfter?: string;
}

export const ImageComparison: React.FC<ImageComparisonProps> = ({ 
  beforeImage, 
  afterImage, 
  altBefore = 'Before', 
  altAfter = 'After' 
}) => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = useCallback((clientXValue: number) => {
        if (!isDragging || !containerRef.current) return;
        
        const rect = containerRef.current.getBoundingClientRect();
        let newPosition = ((clientXValue - rect.left) / rect.width) * 100;
        newPosition = Math.max(0, Math.min(100, newPosition));
        
        setSliderPosition(newPosition);
    }, [isDragging]);

    const handleMouseDown = () => setIsDragging(true);
    const handleMouseUp = useCallback(() => setIsDragging(false), []);
    const handleMouseMove = (e: React.MouseEvent) => handleMove(e.clientX);
    
    const handleTouchStart = () => setIsDragging(true);
    const handleTouchEnd = () => setIsDragging(false);
    const handleTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);

    useEffect(() => {
        window.addEventListener('mouseup', handleMouseUp);
        return () => {
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [handleMouseUp]);

    return (
        <div 
            ref={containerRef}
            className="relative w-full h-full select-none overflow-hidden shadow-2xl bg-black"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            {/* After Image (Top Layer) */}
            <div
                className="absolute top-0 left-0 h-full w-full overflow-hidden z-10"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
                <img
                    src={afterImage}
                    alt={altAfter}
                    className="h-full w-full object-cover"
                    draggable="false"
                />
                
                {/* After Label */}
                <div className="absolute top-8 left-8 px-4 py-2 bg-accent/90 text-black text-xs font-bold uppercase tracking-widest z-20 backdrop-blur-sm">
                    Becoming
                </div>
            </div>

            {/* Before Image (Bottom Layer) */}
            <img
                src={beforeImage}
                alt={altBefore}
                className="block h-full w-full object-cover grayscale opacity-50"
                draggable="false"
            />
            
            {/* Before Label */}
            <div className="absolute top-8 right-8 px-4 py-2 bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-widest z-0 backdrop-blur-sm">
                The Decision
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 w-[2px] bg-accent/50 cursor-ew-resize flex items-center justify-center z-30"
                style={{ left: `calc(${sliderPosition}% - 1px)` }}
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
            >
                <div className={`bg-black border-2 border-accent rounded-full h-14 w-14 flex items-center justify-center shadow-[0_0_20px_rgba(217,255,63,0.4)] transition-all duration-300 ease-out ${isDragging ? 'scale-110' : 'hover:scale-105'}`}>
                    <div className="flex gap-1.5 items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                        <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse delay-75" />
                        <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse delay-150" />
                    </div>
                </div>
            </div>
            
            {/* Instruction Overlay */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity">
               <span className="text-[10px] text-white uppercase tracking-[0.4em] whitespace-nowrap bg-black/40 px-4 py-2 backdrop-blur-md">Slide to reveal transformation</span>
            </div>
        </div>
    );
};
