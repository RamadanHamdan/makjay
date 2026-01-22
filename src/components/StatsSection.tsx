'use client';

import React, { useRef } from 'react';
import { useInView, motion, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

const Counter = ({ value, label }: { value: number, label: string }) => {
    const ref = useRef(null);
    const inView = useInView(ref, { once: true, margin: "-100px" });
    const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
    const display = useTransform(spring, (current) => Math.round(current).toLocaleString());

    useEffect(() => {
        if (inView) {
            spring.set(value);
        }
    }, [inView, value, spring]);

    return (
        <div ref={ref} className="text-center">
            <motion.p className="text-7xl md:text-9xl font-bold text-white mb-4">
                {display}
            </motion.p>
            <p className="text-xl md:text-2xl text-zinc-500 uppercase tracking-widest">{label}</p>
        </div>
    );
};

export default function StatsSection() {
    return (
        <section className="bg-black py-32 relative z-10 border-t border-zinc-900">
            <div className="container mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-16">
                <Counter value={1850} label="Farmers Supported" />
                <Counter value={24} label="Countries Sourced" />
                <Counter value={100000} label="Cups Served" />
            </div>
        </section>
    );
}
