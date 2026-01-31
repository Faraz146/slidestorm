import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CountdownTimer } from '@/components/CountdownTimer';
import { isRegistrationOpen } from '@/hooks/useCountdown';
import { Calendar, Wallet, FileText, ExternalLink } from 'lucide-react';

export function Hero() {
  const registrationOpen = isRegistrationOpen();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 animated-gradient">
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.3) 0%, transparent 50%),
                              radial-gradient(circle at 80% 20%, rgba(96, 165, 250, 0.2) 0%, transparent 50%),
                              radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1) 0%, transparent 70%)`,
          }}
        />
      </div>

      {/* Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Institution Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 flex justify-center"
          >
            <img
              src="/images/aiktclogo.png"
              alt="Anjuman-I-Islam's Kalsekar Technical Campus"
              className="h-14 sm:h-20 md:h-24 w-auto object-contain"
            />
          </motion.div>

          {/* Event Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6"
          >
            <span className="text-gradient">SLIDE STORM</span>
            <span className="text-white ml-2 sm:ml-4">1.0</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl sm:text-2xl md:text-3xl text-gray-300 font-medium mb-8 max-w-3xl mx-auto leading-relaxed"
          >
            Turning Ideas into Impact through{' '}
            <span className="text-blue-400">Creativity</span> &{' '}
            <span className="text-blue-400">Technology</span>
          </motion.p>

          {/* Info Badges */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-10"
          >
            <Badge className="px-4 py-2 bg-amber-500/20 text-amber-300 border-amber-500/30">
              <Calendar className="w-4 h-4 mr-2" />
              Last Date: 31 January 2026
            </Badge>
            <Badge className="px-4 py-2 bg-green-500/20 text-green-300 border-green-500/30">
              <Wallet className="w-4 h-4 mr-2" />
              No Registration Fees
            </Badge>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
          >
            {registrationOpen ? (
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLScQSwxveYAEGlOgHvAd8oH7Pw4UoemBgpcnfZiG0qG77n0zhw/viewform"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button 
                  size="lg" 
                  className="px-8 py-6 text-lg font-semibold bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 pulse-glow transition-all duration-300 hover:scale-105"
                >
                  Register Now
                  <ExternalLink className="w-5 h-5 ml-2" />
                </Button>
              </a>
            ) : (
              <Button 
                size="lg" 
                disabled
                className="px-8 py-6 text-lg font-semibold opacity-50 cursor-not-allowed"
              >
                Registration Closed
              </Button>
            )}
            <Button 
              size="lg" 
              variant="outline" 
              className="px-8 py-6 text-lg font-semibold border-white/30 text-white hover:bg-white/10 transition-all duration-300"
              onClick={() => scrollToSection('about')}
            >
              <FileText className="w-5 h-5 mr-2" />
              View Guidelines
            </Button>
          </motion.div>

          {/* Countdown Timer */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <CountdownTimer />
          </motion.div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a1628] to-transparent" />
    </section>
  );
}
