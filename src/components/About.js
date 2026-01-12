'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCode, FaLaptopCode, FaPalette, FaRocket } from 'react-icons/fa';
import { aboutMe, personalInfo } from '@/data/portfolioData';

const highlights = [
    { icon: FaCode, title: 'Clean Code', desc: 'Writing maintainable, scalable solutions' },
    { icon: FaLaptopCode, title: 'Frontend Expert', desc: 'React.js & Modern JavaScript' },
    { icon: FaPalette, title: 'UI/UX Focus', desc: 'User-centric design approach' },
    { icon: FaRocket, title: 'Performance', desc: 'Optimized & lightning fast' },
];

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="about" className="section relative overflow-hidden" ref={ref}>
            {/* Background decorations */}
            <div className="bg-gradient-blob bg-blob-lavender absolute top-1/2 -left-60 opacity-10" />

            <div className="container mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-[#00ffcc] font-mono text-sm tracking-wider uppercase mb-4 block">
                        Get to know me
                    </span>
                    <h2 className="section-title">
                        About <span className="gradient-text">Me</span>
                    </h2>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left - Image/Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative w-full max-w-md mx-auto">
                            {/* Decorative Frame */}
                            <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#b794f6] to-[#00ffcc] p-[2px]">
                                <div className="w-full h-full rounded-2xl bg-[#0a0a0f]" />
                            </div>

                            {/* Main Card */}
                            <div className="relative glass-card p-8 rounded-2xl">
                                {/* Code Block Style Info */}
                                <div className="font-mono text-sm space-y-3">
                                    <div className="flex items-center gap-2 text-[#718096]">
                                        <span className="text-[#b794f6]">const</span>
                                        <span className="text-[#00ffcc]">developer</span>
                                        <span>=</span>
                                        <span className="text-[#b794f6]">{'{'}</span>
                                    </div>
                                    <div className="pl-6 space-y-2">
                                        <div>
                                            <span className="text-[#a0aec0]">name:</span>
                                            <span className="text-[#ffd93d] ml-2">"{personalInfo.name}"</span>,
                                        </div>
                                        <div>
                                            <span className="text-[#a0aec0]">role:</span>
                                            <span className="text-[#ffd93d] ml-2">"{personalInfo.title}"</span>,
                                        </div>
                                        <div>
                                            <span className="text-[#a0aec0]">location:</span>
                                            <span className="text-[#ffd93d] ml-2">"{personalInfo.location}"</span>,
                                        </div>
                                        <div>
                                            <span className="text-[#a0aec0]">skills:</span>
                                            <span className="text-[#b794f6] ml-2">[</span>
                                            <span className="text-[#ffd93d]">"React"</span>,
                                            <span className="text-[#ffd93d] ml-1">"JS"</span>,
                                            <span className="text-[#ffd93d] ml-1">"CSS"</span>
                                            <span className="text-[#b794f6]">]</span>,
                                        </div>
                                        <div>
                                            <span className="text-[#a0aec0]">passionateAbout:</span>
                                            <span className="text-[#63e6be] ml-2">true</span>,
                                        </div>
                                    </div>
                                    <div className="text-[#b794f6]">{'}'}</div>
                                </div>

                                {/* Animated cursor */}
                                <motion.span
                                    animate={{ opacity: [1, 0] }}
                                    transition={{ duration: 0.8, repeat: Infinity }}
                                    className="inline-block w-2 h-5 bg-[#00ffcc] ml-1"
                                />
                            </div>

                            {/* Floating decorations */}
                            <motion.div
                                animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute -top-6 -right-6 w-20 h-20 rounded-xl bg-gradient-to-br from-[#b794f6] to-[#805ad5] opacity-20 blur-sm"
                            />
                            <motion.div
                                animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
                                transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                                className="absolute -bottom-6 -left-6 w-16 h-16 rounded-full bg-gradient-to-br from-[#00ffcc] to-[#20c997] opacity-20 blur-sm"
                            />
                        </div>
                    </motion.div>

                    {/* Right - Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="space-y-6"
                    >
                        <p className="text-lg text-[#a0aec0] leading-relaxed">
                            {aboutMe.description}
                        </p>
                        <p className="text-[#718096] leading-relaxed">
                            Comfortable working with Git, modern frontend tools, and collaborative development workflows.
                            Actively improving problem-solving skills and writing maintainable, performance-focused code.
                        </p>

                        {/* Highlights Grid */}
                        <div className="grid grid-cols-2 gap-4 pt-4">
                            {highlights.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                                    className="glass-card p-4 rounded-xl group hover:border-[#b794f6]/50 transition-all duration-300"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#b794f6]/20 to-[#00ffcc]/20 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                                        <item.icon className="text-[#b794f6] text-lg" />
                                    </div>
                                    <h4 className="font-semibold text-white mb-1">{item.title}</h4>
                                    <p className="text-xs text-[#718096]">{item.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
