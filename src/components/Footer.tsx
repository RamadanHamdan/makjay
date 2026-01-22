import React from 'react';

export default function Footer() {
    return (
        <footer className="bg-black py-12 relative z-10 text-white border-t border-zinc-800">
            <div className="container mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
                <div>
                    <h2 className="text-2xl font-bold">MAKJAY</h2>
                    <p className="text-zinc-500 text-sm mt-2">© 2024 Makjay Coffee. All rights reserved.</p>
                </div>

                <div className="flex gap-8 text-sm uppercase tracking-widest text-zinc-400">
                    <a href="#" className="hover:text-white transition-colors">Instagram</a>
                    <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    <a href="#" className="hover:text-white transition-colors">Privacy</a>
                </div>
            </div>
        </footer>
    );
}
