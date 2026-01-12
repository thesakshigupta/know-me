'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaGithub, FaExternalLinkAlt, FaFolder } from 'react-icons/fa';
import { projects } from '@/data/portfolioData';

export default function Projects() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="projects" className="section relative overflow-hidden" ref={ref}>
            {/* Background decorations */}
            <div className="bg-gradient-blob bg-blob-teal absolute top-1/4 -right-60 opacity-10" />
            <div className="bg-gradient-blob bg-blob-lavender absolute bottom-1/4 -left-60 opacity-10" />

            <div className="container mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-[#00ffcc] font-mono text-sm tracking-wider uppercase mb-4 block">
                        My Work
                    </span>
                    <h2 className="section-title">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="section-subtitle">
                        A showcase of my recent work and personal projects that demonstrate my skills in frontend development.
                    </p>
                </motion.div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: 0.1 * index }}
                            className="group relative"
                        >
                            <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col hover:border-[#b794f6]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(183,148,246,0.15)]">
                                {/* Project Image/Preview */}
                                <div className="relative h-48 bg-gradient-to-br from-[#1a1a25] to-[#12121a] overflow-hidden">
                                    {/* Placeholder Pattern */}
                                    <div className="absolute inset-0 grid-pattern opacity-30" />

                                    {/* Folder Icon as placeholder */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <motion.div
                                            className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#b794f6]/20 to-[#00ffcc]/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-500"
                                            whileHover={{ rotate: 5 }}
                                        >
                                            <FaFolder className="text-4xl text-[#b794f6]" />
                                        </motion.div>
                                    </div>

                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                    {/* Featured badge */}
                                    {project.featured && (
                                        <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-[#b794f6] to-[#805ad5] text-xs font-semibold">
                                            Featured
                                        </div>
                                    )}
                                </div>

                                {/* Project Content */}
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold mb-3 text-white group-hover:text-[#b794f6] transition-colors">
                                        {project.title}
                                    </h3>
                                    <p className="text-[#718096] text-sm mb-4 flex-1 leading-relaxed">
                                        {project.description}
                                    </p>

                                    {/* Technologies */}
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="px-3 py-1 text-xs font-mono rounded-full bg-[rgba(183,148,246,0.1)] text-[#b794f6] border border-[rgba(183,148,246,0.2)]"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    {/* Links */}
                                    <div className="flex items-center gap-4 pt-4 border-t border-[rgba(255,255,255,0.05)]">
                                        <motion.a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-sm text-[#a0aec0] hover:text-[#00ffcc] transition-colors"
                                            whileHover={{ x: 2 }}
                                        >
                                            <FaGithub />
                                            <span>Code</span>
                                        </motion.a>
                                        {project.liveDemo !== '#' && (
                                            <motion.a
                                                href={project.liveDemo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 text-sm text-[#a0aec0] hover:text-[#00ffcc] transition-colors"
                                                whileHover={{ x: 2 }}
                                            >
                                                <FaExternalLinkAlt />
                                                <span>Live Demo</span>
                                            </motion.a>
                                        )}
                                    </div>
                                </div>

                                {/* Animated border on hover */}
                                <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-[#b794f6]/30 transition-colors duration-500 pointer-events-none" />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* View More Link */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="text-center mt-12"
                >
                    <motion.a
                        href="https://github.com/thesakshigupta"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[#a0aec0] hover:text-[#00ffcc] transition-colors group"
                        whileHover={{ y: -2 }}
                    >
                        <span>View more on GitHub</span>
                        <FaGithub className="group-hover:rotate-12 transition-transform" />
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
