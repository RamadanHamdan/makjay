'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function CTASection() {
    return (
        <section className="relative z-10 h-screen flex items-center justify-center overflow-hidden bg-white text-black">
            <div className="absolute inset-0 z-0">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 5, -5, 0],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 via-gray-100 to-white"
                />
            </div>

            <div className="container mx-auto px-8 relative z-10 text-center">
                <h2 className="text-6xl md:text-9xl font-bold mb-8 tracking-tighter">
                    Ready to <br /> Ascend?
                </h2>

                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-black text-white px-16 py-6 rounded-full text-xl md:text-2xl font-bold uppercase tracking-widest shadow-2xl"
                >
                    Order Now
                </motion.button>
            </div>
        </section>
    );
}
