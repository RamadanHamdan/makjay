'use client';

import React from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

export function SplitText({ children, progress }: { children: string; progress: MotionValue<number> }) {
    const words = children.split(" ");
    return (
        <span className="flex flex-wrap gap-x-[0.25em] justify-center">
            {words.map((word, i) => {
                const start = i / words.length;
                const end = start + (1 / words.length);
                // Map scroll progress to opacity 0->1 for this word
                return (
                    <Word key={i} word={word} range={[start, end]} progress={progress} />
                );
            })}
        </span>
    );
}

const Word = ({ word, range, progress }: { word: string, range: [number, number], progress: MotionValue<number> }) => {
    const opacity = useTransform(progress, range, [0.3, 1]);
    return (
        <span className="relative">
            <motion.span style={{ opacity }} className="transition-opacity duration-200">
                {word}
            </motion.span>
        </span>
    );
}
