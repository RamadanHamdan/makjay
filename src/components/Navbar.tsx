'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const menuVariants = {
        closed: {
            opacity: 0,
            y: "-100%",
            transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] as const }
        },
        open: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.76, 0, 0.24, 1] as const }
        }
    };

    const linkVariants = {
        closed: { y: "100%", opacity: 0 },
        open: (i: number) => ({
            y: 0,
            opacity: 1,
            transition: { duration: 0.5, delay: 0.3 + i * 0.1, ease: [0.76, 0, 0.24, 1] as const }
        })
    };

    const navLinks = [
        { name: "About", href: "#about" },
        { name: "Products", href: "#products" },
        { name: "Our Story", href: "#story" },
        { name: "Contact", href: "#contact" }
    ];

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-[100] px-8 py-6 flex justify-between items-center mix-blend-difference text-white">
                <div className="text-2xl font-bold tracking-tighter">MAKJAY</div>
                <button onClick={toggleMenu} className="flex flex-col gap-1.5 focus:outline-none">
                    <motion.span
                        animate={{ rotate: isOpen ? 45 : 0, y: isOpen ? 8 : 0 }}
                        className="w-8 h-0.5 bg-white block origin-center"
                    />
                    <motion.span
                        animate={{ opacity: isOpen ? 0 : 1 }}
                        className="w-8 h-0.5 bg-white block"
                    />
                    <motion.span
                        animate={{ rotate: isOpen ? -45 : 0, y: isOpen ? -8 : 0 }}
                        className="w-8 h-0.5 bg-white block origin-center"
                    />
                </button>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={menuVariants}
                        initial="closed"
                        animate="open"
                        exit="closed"
                        className="fixed inset-0 bg-black z-[90] flex flex-col justify-center items-center"
                    >
                        <div className="flex flex-col gap-8 text-center over">
                            {navLinks.map((link, i) => (
                                <div key={link.name} className="overflow-hidden">
                                    <motion.a
                                        href={link.href}
                                        custom={i}
                                        variants={linkVariants}
                                        className="text-6xl md:text-8xl font-bold hover:text-gray-400 transition-colors block"
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </motion.a>
                                </div>
                            ))}
                        </div>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1, transition: { delay: 0.8 } }}
                            className="absolute bottom-12 flex gap-8 text-sm uppercase tracking-widest text-gray-500"
                        >
                            <a href="#" className="hover:text-white transition-colors">Instagram</a>
                            <a href="#" className="hover:text-white transition-colors">Twitter</a>
                            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
