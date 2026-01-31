import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glowColor?: string;
}

export function GlassCard({ 
  children, 
  className = '', 
  hoverEffect = true,
  glowColor = 'rgba(59, 130, 246, 0.3)'
}: GlassCardProps) {
  return (
    <motion.div
      className={`glass rounded-2xl p-6 ${className}`}
      whileHover={hoverEffect ? {
        y: -8,
        boxShadow: `0 20px 40px ${glowColor}`,
      } : {}}
      transition={{
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
