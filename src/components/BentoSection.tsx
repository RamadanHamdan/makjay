'use client';

import React from 'react';
import { motion } from 'framer-motion';

const BentoCard = ({ className, title, subtitle, delay }: { className?: string, title: string, subtitle: string, delay: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay, ease: [0.25, 0.4, 0.25, 1] }}
        viewport={{ once: true, margin: "-100px" }}
        className={`bg-zinc-800 rounded-3xl p-8 flex flex-col justify-end overflow-hidden relative group ${className}`}
    >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
        <motion.div
            className="absolute inset-0 bg-zinc-700 opacity-20 group-hover:scale-105 transition-transform duration-700"
        /* Placeholder for actual image */
        />
        <div className="relative z-20">
            <h3 className="text-3xl font-bold mb-2 text-white">{title}</h3>
            <p className="text-zinc-400">{subtitle}</p>
        </div>
    </motion.div>
);

export default function BentoSection() {
    return (
        <section className="bg-zinc-900 py-24 px-8 min-h-screen relative z-10">
            <div className="container mx-auto">
                <h2 className="text-5xl md:text-7xl font-bold mb-16 text-center text-white">Our Collections</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
                    <BentoCard
                        className="md:col-span-2 bg-blue-900/20"
                        title="Single Origin Series"
                        subtitle="Directly from the farmers."
                        delay={0.1}
                    />
                    <BentoCard
                        className="md:col-span-1 bg-red-900/20"
                        title="Dark Roast"
                        subtitle="Bold and intense."
                        delay={0.2}
                    />
                    <BentoCard
                        className="md:col-span-1 bg-green-900/20"
                        title="Limited Edition"
                        subtitle="Exclusive micro-lots."
                        delay={0.3}
                    />
                    <BentoCard
                        className="md:col-span-2 bg-purple-900/20"
                        title="Makjay Signature"
                        subtitle="Our house blend."
                        delay={0.4}
                    />
                </div>
            </div>
        </section>
    );
}
