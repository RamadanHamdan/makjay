'use client';

import React, { useRef } from 'react';
import { useScroll } from 'framer-motion';
import { SplitText } from './SplitText';

export default function AboutSection() {
    const container = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: container,
        offset: ["start 0.9", "end 0.5"]
    });

    return (
        <section ref={container} id="about" className="min-h-screen flex items-center justify-center bg-zinc-900 py-24 relative z-10 rounded-t-3xl shadow-2xl -mt-[20vh] border-t border-zinc-800">
            <div className="container mx-auto px-8 max-w-4xl text-center">
                <p className="text-4xl md:text-6xl font-medium leading-tight text-white mb-12">
                    <SplitText progress={scrollYProgress}>
                        At Makjay, we believe coffee is more than just a drink. It is a ritual, a moment of pause, and a celebration of flavor. Sourced from the highest peaks, roasted with obsession.
                    </SplitText>
                </p>
            </div>
        </section>
    );
}
