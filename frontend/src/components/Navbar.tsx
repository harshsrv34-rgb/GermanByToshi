'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        setIsLoggedIn(!!localStorage.getItem('token'));
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        setIsLoggedIn(false);
        router.push('/login');
    };

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-3' : 'py-5'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="glass-light rounded-3xl flex justify-between h-20 items-center px-8 soft-shadow">
                    <div className="flex items-center space-x-12">
                        <Link href="/" className="flex items-center space-x-4 group">
                            {/* Logo Circle */}
                            <motion.div
                                whileHover={{ scale: 1.05, rotate: 2 }}
                                className="relative w-14 h-14 bg-brand-pink rounded-full flex items-center justify-center border-2 border-brand-pink-dark shadow-lg transition-all"
                            >
                                <span className="text-brand-black font-serif italic text-2xl font-bold">DbT</span>
                            </motion.div>
                            {/* Brand Text */}
                            <div className="flex flex-col">
                                <span className="text-sm font-black tracking-[0.15em] text-brand-black uppercase leading-none">Deutschkurs</span>
                                <span className="text-[11px] font-bold tracking-wider text-gray-600 uppercase">bei Toshi</span>
                            </div>
                        </Link>

                        <div className="hidden md:flex space-x-8">
                            <Link href="/courses" className="text-gray-700 hover:text-brand-pink-dark font-bold text-sm tracking-wide transition-all">
                                Courses
                            </Link>
                            {isLoggedIn && (
                                <Link href="/dashboard" className="text-gray-700 hover:text-brand-pink-dark font-bold text-sm tracking-wide transition-all">
                                    Dashboard
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        {isLoggedIn ? (
                            <button
                                onClick={handleLogout}
                                className="text-xs font-black text-gray-600 hover:text-red-500 uppercase tracking-widest transition-all"
                            >
                                Logout
                            </button>
                        ) : (
                            <>
                                <Link href="/login" className="text-xs font-black text-gray-700 hover:text-brand-pink-dark uppercase tracking-widest transition-all">
                                    Sign in
                                </Link>
                                <Link href="/register" className="relative group/btn">
                                    <div className="absolute -inset-0.5 bg-brand-pink-dark rounded-full blur opacity-40 group-hover/btn:opacity-70 transition duration-300"></div>
                                    <div className="relative bg-brand-black text-white px-8 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:scale-105 transition-all shadow-lg">
                                        Join Now
                                    </div>
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
