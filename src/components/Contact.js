'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, FaPhone, FaPaperPlane } from 'react-icons/fa';
import { personalInfo } from '@/data/portfolioData';

const contactLinks = [
    {
        icon: FaEnvelope,
        label: 'Email',
        value: personalInfo.email,
        href: `mailto:${personalInfo.email}`,
        color: '#b794f6',
    },
    {
        icon: FaLinkedin,
        label: 'LinkedIn',
        value: 'Connect with me',
        href: personalInfo.linkedin,
        color: '#0077B5',
    },
    {
        icon: FaGithub,
        label: 'GitHub',
        value: '@Sakshisatya',
        href: personalInfo.github,
        color: '#ffffff',
    }
];

export default function Contact() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-100px' });

    return (
        <section id="contact" className="section relative overflow-hidden" ref={ref}>
            {/* Background decorations */}
            <div className="bg-gradient-blob bg-blob-teal absolute top-1/3 -left-60 opacity-10" />
            <div className="bg-gradient-blob bg-blob-lavender absolute bottom-1/3 -right-60 opacity-10" />

            <div className="container mx-auto px-6">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-[#00ffcc] font-mono text-sm tracking-wider uppercase mb-4 block">
                        Get In Touch
                    </span>
                    <h2 className="section-title">
                        Let's Work <span className="gradient-text">Together</span>
                    </h2>
                    <p className="section-subtitle">
                        I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {/* Main CTA Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="glass-card p-8 md:p-12 rounded-3xl mb-8 relative overflow-hidden"
                    >
                        {/* Gradient border effect */}
                        <div className="absolute inset-0 rounded-3xl p-[1px] bg-gradient-to-r from-[#b794f6] via-[#00ffcc] to-[#b794f6] -z-10 opacity-30" />

                        <div className="text-center mb-8">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={isInView ? { scale: 1 } : {}}
                                transition={{ duration: 0.5, delay: 0.3, type: 'spring' }}
                                className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#b794f6]/20 to-[#00ffcc]/20 flex items-center justify-center"
                            >
                                <FaPaperPlane className="text-3xl text-[#b794f6]" />
                            </motion.div>
                            <h3 className="text-2xl md:text-3xl font-bold mb-4">
                                Have a project in mind?
                            </h3>
                            <p className="text-[#a0aec0] max-w-lg mx-auto">
                                Whether you need a stunning website, a web application, or just want to say hi,
                                feel free to reach out. I'd love to hear from you!
                            </p>
                        </div>

                        {/* Quick Email Button */}
                        <div className="text-center">
                            <motion.a
                                href={`mailto:${personalInfo.email}`}
                                className="btn-primary inline-flex items-center gap-3 text-lg px-8 py-4"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <FaEnvelope />
                                Send me an email
                            </motion.a>
                        </div>
                    </motion.div>

                    {/* Contact Links Grid */}
                    <div className="flex justify-center">
                        <div className="grid sm:grid-cols-3 gap-4">
                            {contactLinks.map((link, index) => (
                                <motion.a
                                    key={link.label}
                                    href={link.href}
                                    target={link.label !== 'Email' ? '_blank' : undefined}
                                    rel={link.label !== 'Email' ? 'noopener noreferrer' : undefined}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                                    whileHover={{ y: -5, scale: 1.02 }}
                                    className="glass-card p-5 rounded-xl text-center group hover:border-[#b794f6]/50 transition-all duration-300"
                                >
                                    <div
                                        className="w-12 h-12 mx-auto mb-3 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                                        style={{ backgroundColor: `${link.color}15` }}
                                    >
                                        <link.icon
                                            className="text-xl transition-colors duration-300"
                                            style={{ color: link.color }}
                                        />
                                    </div>
                                    <h4 className="font-semibold text-white mb-1">{link.label}</h4>
                                    <p className="text-xs text-[#718096] truncate">{link.value}</p>
                                </motion.a>
                            ))}
                        </div>
                    </div>

                    {/* Location */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={isInView ? { opacity: 1 } : {}}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="mt-8 text-center"
                    >
                        <div className="inline-flex items-center gap-2 text-[#718096]">
                            <FaMapMarkerAlt className="text-[#00ffcc]" />
                            <span>{personalInfo.location}</span>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

