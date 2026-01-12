'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
    FaReact, FaHtml5, FaCss3Alt, FaPython, FaJava, FaGitAlt,
    FaGithub, FaLinux, FaNodeJs
} from 'react-icons/fa';
import {
    SiJavascript, SiTailwindcss, SiNextdotjs, SiC, SiMysql, SiFlutter
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { techStack } from '@/data/portfolioData';

const iconMap = {
    FaReact: FaReact,
    FaHtml5: FaHtml5,
    FaCss3Alt: FaCss3Alt,
    FaPython: FaPython,
    FaJava: FaJava,
    FaGitAlt: FaGitAlt,
    FaGithub: FaGithub,
    FaLinux: FaLinux,
    FaNodeJs: FaNodeJs,
    SiJavascript: SiJavascript,
    SiTailwindcss: SiTailwindcss,
    SiNextdotjs: SiNextdotjs,
    SiC: SiC,
    SiMysql: SiMysql,
    SiVisualstudiocode: VscVscode,
    SiFlutter: SiFlutter,
};

const categories = [
    { key: 'frontend', title: 'Frontend', gradient: 'from-[#b794f6] to-[#805ad5]' },
    { key: 'languages', title: 'Languages', gradient: 'from-[#00ffcc] to-[#20c997]' },
    { key: 'tools', title: 'Dev Tools', gradient: 'from-[#b794f6] to-[#00ffcc]' },
];

export default function TechStack() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="skills" className="section relative overflow-hidden" ref={ref}>
            {/* Background decorations */}
            <div className="bg-gradient-blob bg-blob-lavender absolute top-1/3 -right-60 opacity-10" />

            <div className="container mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-[#00ffcc] font-mono text-sm tracking-wider uppercase mb-4 block">
                        Technologies
                    </span>
                    <h2 className="section-title">
                        My <span className="gradient-text">Tech Stack</span>
                    </h2>
                    <p className="section-subtitle">
                        The tools and technologies I use to bring ideas to life.
                    </p>
                </motion.div>

                {/* Tech Categories */}
                <div className="space-y-12">
                    {categories.map((category, catIndex) => (
                        <motion.div
                            key={category.key}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                        >
                            {/* Category Title */}
                            <div className="flex items-center gap-4 mb-6">
                                <h3 className={`text-xl font-bold bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent`}>
                                    {category.title}
                                </h3>
                                <div className={`flex-1 h-px bg-gradient-to-r ${category.gradient} opacity-20`} />
                            </div>

                            {/* Tech Grid */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {techStack[category.key].map((tech, index) => {
                                    const IconComponent = iconMap[tech.icon];
                                    return (
                                        <motion.div
                                            key={tech.name}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                            transition={{ duration: 0.3, delay: catIndex * 0.1 + index * 0.05 }}
                                            whileHover={{ y: -5, scale: 1.05 }}
                                            className="group"
                                        >
                                            <div className="glass-card p-4 rounded-xl text-center hover:border-[#b794f6]/50 transition-all duration-300 h-full">
                                                <div
                                                    className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:shadow-lg"
                                                    style={{
                                                        backgroundColor: `${tech.color}15`,
                                                        boxShadow: `0 0 0 rgba(${parseInt(tech.color.slice(1, 3), 16)}, ${parseInt(tech.color.slice(3, 5), 16)}, ${parseInt(tech.color.slice(5, 7), 16)}, 0)`,
                                                    }}
                                                >
                                                    {IconComponent && (
                                                        <IconComponent
                                                            className="text-2xl transition-transform duration-300 group-hover:scale-110"
                                                            style={{ color: tech.color }}
                                                        />
                                                    )}
                                                </div>
                                                <span className="text-sm text-[#a0aec0] group-hover:text-white transition-colors font-medium">
                                                    {tech.name}
                                                </span>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Additional Skills */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    className="mt-12 text-center"
                >
                    <p className="text-[#718096] text-sm">
                        And more: <span className="text-[#a0aec0]">Problem Solving • Clean Architecture • Responsive Design • API Integration • Version Control</span>
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
