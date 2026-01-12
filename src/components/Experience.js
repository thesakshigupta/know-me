'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaBriefcase, FaMapMarkerAlt, FaCalendarAlt, FaCheckCircle } from 'react-icons/fa';
import { experience, workshops } from '@/data/portfolioData';

export default function Experience() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="experience" className="section relative overflow-hidden" ref={ref}>
            {/* Background decorations */}
            <div className="bg-gradient-blob bg-blob-teal absolute bottom-1/4 -left-60 opacity-10" />

            <div className="container mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-[#00ffcc] font-mono text-sm tracking-wider uppercase mb-4 block">
                        Professional Journey
                    </span>
                    <h2 className="section-title">
                        Work <span className="gradient-text">Experience</span>
                    </h2>
                </motion.div>

                {/* Timeline */}
                <div className="max-w-3xl mx-auto relative">
                    {/* Timeline Line */}
                    <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#b794f6] via-[#00ffcc] to-transparent transform md:-translate-x-1/2" />

                    {experience.map((exp, index) => (
                        <motion.div
                            key={exp.id}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            className={`relative mb-12 md:w-1/2 ${index % 2 === 0
                                    ? 'md:pr-12 md:text-right'
                                    : 'md:ml-auto md:pl-12'
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div className={`absolute top-0 ${index % 2 === 0
                                    ? 'left-0 md:left-auto md:-right-3'
                                    : 'left-0 md:-left-3'
                                } w-6 h-6 rounded-full bg-gradient-to-br from-[#b794f6] to-[#00ffcc] border-4 border-[#0a0a0f] z-10 transform md:translate-x-0`} />

                            {/* Content Card */}
                            <div className="glass-card p-6 rounded-2xl ml-10 md:ml-0 hover:border-[#b794f6]/50 transition-all duration-300 group">
                                {/* Header */}
                                <div className={`mb-4 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                                    <h3 className="text-lg font-bold text-white group-hover:text-[#b794f6] transition-colors">
                                        {exp.title}
                                    </h3>
                                    <div className="flex items-center gap-2 text-[#00ffcc] font-medium mt-1 flex-wrap">
                                        <FaBriefcase className="text-sm" />
                                        <span className="text-sm">{exp.company}</span>
                                    </div>
                                </div>

                                {/* Meta Info */}
                                <div className={`flex flex-wrap gap-4 mb-4 text-xs text-[#718096] ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                                    <span className="flex items-center gap-1">
                                        <FaCalendarAlt />
                                        {exp.period}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <FaMapMarkerAlt />
                                        {exp.location}
                                    </span>
                                </div>

                                {/* Highlights */}
                                <ul className="space-y-2">
                                    {exp.highlights.map((highlight, i) => (
                                        <li
                                            key={i}
                                            className={`flex items-start gap-2 text-sm text-[#a0aec0] ${index % 2 === 0 ? 'md:flex-row-reverse md:text-right' : ''}`}
                                        >
                                            <FaCheckCircle className="text-[#00ffcc] mt-1 flex-shrink-0" />
                                            <span>{highlight}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Workshops Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="mt-20"
                >
                    <h3 className="text-xl font-bold text-center mb-8">
                        Workshops & <span className="text-[#00ffcc]">Certifications</span>
                    </h3>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
                        {workshops.map((workshop, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="glass-card p-4 rounded-xl text-center hover:border-[#b794f6]/50 transition-all duration-300"
                            >
                                <h4 className="font-semibold text-white text-sm mb-2">{workshop.title}</h4>
                                <p className="text-xs text-[#718096] mb-2">{workshop.organization}</p>
                                <div className="flex items-center justify-center gap-2 text-xs text-[#00ffcc]">
                                    <FaCalendarAlt />
                                    <span>{workshop.date}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
