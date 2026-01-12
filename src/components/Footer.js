'use client';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaArrowUp } from 'react-icons/fa';
import { personalInfo } from '@/data/portfolioData';

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative pt-20 pb-8 overflow-hidden">
            {/* Top Border Gradient */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#b794f6]/50 to-transparent" />

            {/* Background Grid */}
            <div className="absolute inset-0 grid-pattern opacity-30" />

            <div className="container mx-auto px-6 relative z-10">
                {/* Main Footer Content */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
                    {/* Logo & Tagline */}
                    <div className="text-center md:text-left">
                        <motion.a
                            href="#home"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToTop();
                            }}
                            className="text-3xl font-bold gradient-text inline-block mb-2"
                            whileHover={{ scale: 1.05 }}
                        >
                            {'<SG />'}
                        </motion.a>
                        <p className="text-[#718096] text-sm max-w-xs">
                            Crafting digital experiences with passion and precision.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-wrap justify-center gap-6 text-sm">
                        {['Home', 'About', 'Projects', 'Skills', 'Experience', 'Contact'].map((link) => (
                            <motion.a
                                key={link}
                                href={`#${link.toLowerCase()}`}
                                onClick={(e) => {
                                    e.preventDefault();
                                    document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
                                }}
                                className="text-[#a0aec0] hover:text-[#b794f6] transition-colors"
                                whileHover={{ y: -2 }}
                            >
                                {link}
                            </motion.a>
                        ))}
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-4">
                        <motion.a
                            href={personalInfo.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[#a0aec0] hover:text-white hover:bg-[rgba(183,148,246,0.2)] transition-all"
                            whileHover={{ y: -3, scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <FaGithub size={18} />
                        </motion.a>
                        <motion.a
                            href={personalInfo.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-10 h-10 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[#a0aec0] hover:text-[#0077B5] hover:bg-[rgba(0,119,181,0.2)] transition-all"
                            whileHover={{ y: -3, scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <FaLinkedin size={18} />
                        </motion.a>
                        <motion.a
                            href={`mailto:${personalInfo.email}`}
                            className="w-10 h-10 rounded-lg bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[#a0aec0] hover:text-[#00ffcc] hover:bg-[rgba(0,255,204,0.2)] transition-all"
                            whileHover={{ y: -3, scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            <FaEnvelope size={18} />
                        </motion.a>
                    </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-[rgba(255,255,255,0.1)] to-transparent mb-8" />

                {/* Bottom Bar */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#718096]">
                    <p className="flex items-center gap-1">
                        © {currentYear} {personalInfo.name}. Made with
                        <FaHeart className="text-[#b794f6] mx-1" />
                        using Next.js
                    </p>

                    {/* Back to Top */}
                    <motion.button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 text-[#a0aec0] hover:text-[#00ffcc] transition-colors group"
                        whileHover={{ y: -2 }}
                    >
                        <span>Back to top</span>
                        <FaArrowUp className="group-hover:-translate-y-1 transition-transform" />
                    </motion.button>
                </div>
            </div>
        </footer>
    );
}
