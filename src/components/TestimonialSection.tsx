'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const testimonials = [
    { text: "The complexity of flavor is unmatched. Simply divine.", author: "James Hoffman" },
    { text: "Makjay has redefined my morning ritual effectively.", author: "Sarah Johnson" },
    { text: "Sustainability meets luxury. A perfect cup.", author: "Michael Chen" },
];

export default function TestimonialSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

    return (
        <section ref={containerRef} className="bg-zinc-900 py-32 overflow-hidden relative z-10 h-[300vh]">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-16 pl-8 md:pl-32">
                    {testimonials.map((t, i) => (
                        <div key={i} className="w-[80vw] md:w-[60vw] flex-shrink-0">
                            <h3 className="text-4xl md:text-7xl font-light italic leading-tight mb-8 text-white">"{t.text}"</h3>
                            <p className="text-xl text-zinc-400">— {t.author}</p>
                        </div>
                    ))}
                    {/* Divider to ensure scrolling finish */}
                    <div className="w-[1px]" />
                </motion.div>
            </div>
        </section>
    );
}
