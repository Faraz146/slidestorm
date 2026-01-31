import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedSection } from '@/components/AnimatedSection';
import { Button } from '@/components/ui/button';
import { isRegistrationOpen, useCountdown } from '@/hooks/useCountdown';
import { ExternalLink, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export function Registration() {
  const registrationOpen = isRegistrationOpen();
  const { days, hours, minutes, seconds } = useCountdown();

  return (
    <section id="registration" className="relative py-20 sm:py-28 lg:py-32">
      {/* Background Accent */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 50%, rgba(59, 130, 246, 0.2) 0%, transparent 60%)`,
        }}
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="glass-strong rounded-3xl p-8 sm:p-12 lg:p-16 text-center border border-blue-500/30">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
                Register <span className="text-gradient">Now</span>
              </h2>
              <p className="text-lg text-gray-400 max-w-xl mx-auto mb-8">
                Secure your spot in SLIDE STORM 1.0 and showcase your talents
              </p>
            </motion.div>

            {/* Registration Status */}
            <AnimatePresence mode="wait">
              {registrationOpen ? (
                <motion.div
                  key="open"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Time Remaining */}
                  <div className="flex items-center justify-center gap-2 mb-8 text-amber-400">
                    <Clock className="w-5 h-5" />
                    <span className="text-sm font-medium uppercase tracking-wider">
                      Hurry! Only {days}d {hours}h {minutes}m {seconds}s left
                    </span>
                  </div>

                  {/* CTA Button */}
                  <a
                    href="https://docs.google.com/forms/d/e/1FAIpQLScQSwxveYAEGlOgHvAd8oH7Pw4UoemBgpcnfZiG0qG77n0zhw/viewform"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                  >
                    <Button 
                      size="lg" 
                      className="px-10 py-7 text-xl font-bold bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 pulse-glow transition-all duration-300 hover:scale-105"
                    >
                      Register Now
                      <ExternalLink className="w-6 h-6 ml-3" />
                    </Button>
                  </a>

                  {/* Benefits */}
                  <div className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-6">
                    {[
                      'No Registration Fee',
                      'Free Meals',
                      'Certificate Included',
                      'Exciting Prizes',
                    ].map((benefit, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.1 }}
                        className="flex items-center gap-2 text-gray-300"
                      >
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <span className="text-sm">{benefit}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="closed"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="py-8"
                >
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-500/20 flex items-center justify-center">
                    <AlertCircle className="w-10 h-10 text-red-400" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                    Registrations Closed
                  </h3>
                  <p className="text-gray-400 text-lg mb-6">
                    The registration period has ended. Thank you for your interest!
                  </p>
                  <div className="glass rounded-xl px-6 py-4 inline-block">
                    <p className="text-blue-400 font-medium">
                      Stay tuned for <span className="text-white">SLIDE STORM 2.0</span>
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Google Form Note */}
            {registrationOpen && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-8 text-sm text-gray-500"
              >
                You will be redirected to Google Forms to complete your registration
              </motion.p>
            )}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
