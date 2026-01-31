import { motion } from 'framer-motion';
import { AnimatedSection } from '@/components/AnimatedSection';
import { Zap, Heart, ExternalLink } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const quickLinks = [
    { label: 'About', id: 'about' },
    { label: 'Details', id: 'details' },
    { label: 'Categories', id: 'categories' },
    { label: 'Prizes', id: 'prizes' },
    { label: 'Register', id: 'registration' },
  ];

  return (
    <footer className="relative py-16 sm:py-20">
      {/* Top Gradient Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      {/* Background */}
      <div className="absolute inset-0 bg-[#050d1a]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Tagline */}
        <AnimatedSection className="text-center mb-12">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="glass-strong rounded-2xl px-8 py-10 inline-block max-w-3xl"
          >
            <Zap className="w-10 h-10 text-blue-400 mx-auto mb-4" />
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-relaxed">
              Come, present, innovate, and let your ideas create a{' '}
              <span className="text-gradient">STORM!</span>
            </p>
          </motion.div>
        </AnimatedSection>

        {/* Quick Links */}
        <AnimatedSection delay={0.2} className="mb-12">
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {quickLinks.map((link, index) => (
              <motion.button
                key={index}
                onClick={() => scrollToSection(link.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-400 hover:text-white transition-colors duration-300 text-sm sm:text-base"
              >
                {link.label}
              </motion.button>
            ))}
          </div>
        </AnimatedSection>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo / Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <div>
              <p className="text-white font-bold">SLIDE STORM 1.0</p>
              <p className="text-xs text-gray-500">AIKTC, New Panvel</p>
            </div>
          </div>

          {/* Copyright */}
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>© 2026 | All rights reserved to AIKTC. Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            <span>by Faraz Sualeh</span>
          </div>

          {/* External Link */}
          <a
            href="https://aiktc.ac.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors duration-300 text-sm"
          >
            <span>Visit AIKTC</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
