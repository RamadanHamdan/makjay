'use client';

import React, { useRef, useEffect, useState } from 'react';
import { useScroll, useTransform, motion, useMotionValueEvent } from 'framer-motion';

const FRAME_COUNT = 240;

export default function SequenceScroll() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loadedCount, setLoadedCount] = useState(0);

    // Load images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        let count = 0;

        for (let i = 1; i <= FRAME_COUNT; i++) {
            const img = new Image();
            // Format number to 3 digits (001, 002, etc.)
            const formattedIndex = i.toString().padStart(3, '0');
            img.src = `/sequence/ezgif-frame-${formattedIndex}.jpg`;

            img.onload = () => {
                count++;
                setLoadedCount(count);
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    // Scroll logic
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

    // Render loop
    const render = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || images.length === 0) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const img = images[Math.round(index)];
        if (!img) return;

        // Set canvas dimensions to match viewport
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Draw image cover-fit
        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    useMotionValueEvent(frameIndex, "change", (latest) => {
        requestAnimationFrame(() => render(latest));
    });

    // Initial render when first image loads or resize
    useEffect(() => {
        if (images.length > 0 && images[0].complete) {
            render(0);
        }
        const handleResize = () => render(frameIndex.get());
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [images]);

    const isLoading = loadedCount < FRAME_COUNT;

    return (
        <div ref={containerRef} className="relative h-[500vh] bg-black">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <canvas
                    ref={canvasRef}
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Loading State - Optional, can be moved to a separate component */}
                {isLoading && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black text-white">
                        <div className="text-2xl font-light tracking-widest animate-pulse">
                            LOADING {Math.round((loadedCount / FRAME_COUNT) * 100)}%
                        </div>
                    </div>
                )}

                {/* Text Overlays - Positioned absolutely over the sticky canvas */}
                <TextOverlay scrollYProgress={scrollYProgress} />
            </div>
        </div>
    );
}

function TextOverlay({ scrollYProgress }: { scrollYProgress: any }) {
    const opacity1 = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const opacity2 = useTransform(scrollYProgress, [0.25, 0.35, 0.45], [0, 1, 0]);
    const opacity3 = useTransform(scrollYProgress, [0.55, 0.65, 0.75], [0, 1, 0]);
    const opacity4 = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);

    return (
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-center text-white">
            {/* 0% - Title */}
            <motion.div style={{ opacity: opacity1 }} className="absolute inset-0 flex items-center justify-center text-center">
                <div>
                    <h1 className="text-6xl md:text-9xl font-bold tracking-tighter mb-4">MAKJAY</h1>
                    <p className="text-xl md:text-2xl tracking-[0.2em] font-light">EST. 2024</p>
                </div>
            </motion.div>

            {/* 30% - Left */}
            <motion.div style={{ opacity: opacity2 }} className="absolute inset-0 flex items-center justify-start container mx-auto px-8">
                <h2 className="text-4xl md:text-7xl font-light leading-tight max-w-2xl">
                    Crafted from the <br />
                    <span className="font-bold">finest selection.</span>
                </h2>
            </motion.div>

            {/* 60% - Right */}
            <motion.div style={{ opacity: opacity3 }} className="absolute inset-0 flex items-center justify-end container mx-auto px-8 text-right">
                <h2 className="text-4xl md:text-7xl font-light leading-tight max-w-2xl">
                    A journey of <br />
                    <span className="font-bold">pure taste.</span>
                </h2>
            </motion.div>

            {/* 90% - CTA */}
            <motion.div style={{ opacity: opacity4 }} className="absolute inset-0 flex items-center justify-center pointer-events-auto">
                <div className="text-center">
                    <p className="text-2xl md:text-4xl mb-8 font-light">Experience the difference.</p>
                    <button className="bg-white text-black px-12 py-4 rounded-full text-lg font-bold hover:scale-105 transition-transform duration-300">
                        ORDER NOW
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
