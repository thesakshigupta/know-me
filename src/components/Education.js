'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt, FaMedal } from 'react-icons/fa';
import { education } from '@/data/portfolioData';

export default function Education() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section className="section relative overflow-hidden" ref={ref}>
            {/* Background decorations */}
            <div className="bg-gradient-blob bg-blob-lavender absolute top-1/2 -right-60 opacity-10" />

            <div className="container mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-[#00ffcc] font-mono text-sm tracking-wider uppercase mb-4 block">
                        Academic Background
                    </span>
                    <h2 className="section-title">
                        My <span className="gradient-text">Education</span>
                    </h2>
                </motion.div>

                {/* Education Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {education.map((edu, index) => (
                        <motion.div
                            key={edu.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                            className="group"
                        >
                            <div className="glass-card p-6 rounded-2xl h-full hover:border-[#b794f6]/50 transition-all duration-300 relative overflow-hidden">
                                {/* Gradient accent */}
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#b794f6] to-[#00ffcc]" />

                                {/* Icon */}
                                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#b794f6]/20 to-[#00ffcc]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <FaGraduationCap className="text-2xl text-[#b794f6]" />
                                </div>

                                {/* Degree */}
                                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#b794f6] transition-colors">
                                    {edu.degree}
                                </h3>

                                {/* Institution */}
                                <p className="text-sm text-[#00ffcc] font-medium mb-3">
                                    {edu.institution}
                                </p>

                                {/* Meta */}
                                <div className="space-y-2 text-xs text-[#718096]">
                                    <div className="flex items-center gap-2">
                                        <FaCalendarAlt className="text-[#b794f6]" />
                                        <span>{edu.period}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <FaMapMarkerAlt className="text-[#b794f6]" />
                                        <span>{edu.location}</span>
                                    </div>
                                </div>

                                {/* Score Badge */}
                                {edu.score && (
                                    <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.05)]">
                                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#b794f6]/10 to-[#00ffcc]/10 border border-[rgba(183,148,246,0.2)]">
                                            <FaMedal className="text-[#ffd93d]" />
                                            <span className="text-sm font-semibold text-white">{edu.score}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
