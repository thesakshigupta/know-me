'use client';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaArrowDown } from 'react-icons/fa';
import { HiDownload } from 'react-icons/hi';
import { personalInfo } from '@/data/portfolioData';

export default function Hero() {
    const [text, setText] = useState('');
    const [showCursor, setShowCursor] = useState(true);
    const fullText = personalInfo.tagline;

    useEffect(() => {
        let index = 0;
        const timer = setInterval(() => {
            if (index <= fullText.length) {
                setText(fullText.slice(0, index));
                index++;
            } else {
                clearInterval(timer);
            }
        }, 50);

        const cursorTimer = setInterval(() => {
            setShowCursor(prev => !prev);
        }, 500);

        return () => {
            clearInterval(timer);
            clearInterval(cursorTimer);
        };
    }, []);

    const scrollToAbout = () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 grid-pattern" />
            <div className="bg-gradient-blob bg-blob-lavender absolute -top-40 -left-40" />
            <div className="bg-gradient-blob bg-blob-teal absolute -bottom-40 -right-40" />

            {/* Floating Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 rounded-full bg-[#b794f6]/30"
                        initial={{
                            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                            y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
                        }}
                        animate={{
                            y: [null, Math.random() * -200 - 100],
                            opacity: [0, 1, 0],
                        }}
                        transition={{
                            duration: Math.random() * 3 + 2,
                            repeat: Infinity,
                            repeatType: 'loop',
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 text-center lg:text-left"
                    >
                        {/* Greeting */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[rgba(183,148,246,0.1)] border border-[rgba(183,148,246,0.2)] mb-6"
                        >
                            <span className="w-2 h-2 rounded-full bg-[#00ffcc] animate-pulse" />
                            <span className="text-sm text-[#a0aec0]">Available for opportunities</span>
                        </motion.div>

                        {/* Name */}
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4"
                        >
                            Hi, I'm{' '}
                            <span className="gradient-text glow-text-lavender">
                                {personalInfo.name}
                            </span>
                        </motion.h1>

                        {/* Title */}
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-xl md:text-2xl lg:text-3xl font-semibold text-[#a0aec0] mb-6"
                        >
                            {personalInfo.title}
                        </motion.h2>

                        {/* Typewriter Tagline */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="text-lg md:text-xl text-[#718096] mb-8 h-8"
                        >
                            <span className="font-mono">
                                {text}
                                <span className={`${showCursor ? 'opacity-100' : 'opacity-0'} text-[#00ffcc]`}>|</span>
                            </span>
                        </motion.div>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
                        >
                            <motion.a
                                href="#projects"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="btn-primary"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                View Projects
                            </motion.a>
                            <motion.a
                                href="#contact"
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="btn-secondary"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <HiDownload />
                                Get in Touch
                            </motion.a>
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 }}
                            className="flex items-center justify-center lg:justify-start gap-4"
                        >
                            <motion.a
                                href={personalInfo.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="icon-wrapper text-[#a0aec0] hover:text-white"
                                whileHover={{ scale: 1.1, rotate: 5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <FaGithub size={22} />
                            </motion.a>
                            <motion.a
                                href={personalInfo.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="icon-wrapper text-[#a0aec0] hover:text-[#0077B5]"
                                whileHover={{ scale: 1.1, rotate: -5 }}
                                whileTap={{ scale: 0.9 }}
                            >
                                <FaLinkedin size={22} />
                            </motion.a>
                        </motion.div>
                    </motion.div>

                    {/* 3D Element */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        className="flex-1 flex items-center justify-center"
                    >
                        <div className="relative w-72 h-72 md:w-96 md:h-96">
                            {/* Outer Ring */}
                            <motion.div
                                className="absolute inset-0 rounded-full border-2 border-[rgba(183,148,246,0.3)]"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                            />

                            {/* Middle Ring */}
                            <motion.div
                                className="absolute inset-8 rounded-full border-2 border-[rgba(0,255,204,0.3)]"
                                animate={{ rotate: -360 }}
                                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                            />

                            {/* 3D Cube Container */}
                            <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: '1000px' }}>
                                <motion.div
                                    className="relative w-32 h-32 md:w-40 md:h-40"
                                    style={{ transformStyle: 'preserve-3d' }}
                                    animate={{
                                        rotateX: [0, 360],
                                        rotateY: [0, 360]
                                    }}
                                    transition={{
                                        duration: 10,
                                        repeat: Infinity,
                                        ease: 'linear'
                                    }}
                                >
                                    {/* Cube Faces */}
                                    {[
                                        { transform: 'translateZ(80px)', bg: 'from-[#b794f6] to-[#805ad5]' },
                                        { transform: 'translateZ(-80px) rotateY(180deg)', bg: 'from-[#00ffcc] to-[#20c997]' },
                                        { transform: 'translateX(-80px) rotateY(-90deg)', bg: 'from-[#b794f6] to-[#00ffcc]' },
                                        { transform: 'translateX(80px) rotateY(90deg)', bg: 'from-[#805ad5] to-[#20c997]' },
                                        { transform: 'translateY(-80px) rotateX(90deg)', bg: 'from-[#b794f6] to-[#805ad5]' },
                                        { transform: 'translateY(80px) rotateX(-90deg)', bg: 'from-[#00ffcc] to-[#20c997]' },
                                    ].map((face, i) => (
                                        <div
                                            key={i}
                                            className={`absolute w-32 h-32 md:w-40 md:h-40 rounded-xl bg-gradient-to-br ${face.bg} opacity-80 backdrop-blur-sm border border-white/20`}
                                            style={{ transform: face.transform }}
                                        />
                                    ))}
                                </motion.div>
                            </div>

                            {/* Floating Code Snippets */}
                            <motion.div
                                className="absolute -top-4 -right-4 code-block text-xs hidden md:block"
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 3, repeat: Infinity }}
                            >
                                const dev = "frontend";
                            </motion.div>
                            <motion.div
                                className="absolute -bottom-4 -left-4 code-block text-xs hidden md:block"
                                animate={{ y: [0, 10, 0] }}
                                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                            >
                                {'<Code passion="true" />'}
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
                onClick={scrollToAbout}
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="flex flex-col items-center gap-2 text-[#a0aec0]"
                >
                    <span className="text-xs uppercase tracking-widest">Scroll</span>
                    <FaArrowDown className="text-[#00ffcc]" />
                </motion.div>
            </motion.div>
        </section>
    );
}
