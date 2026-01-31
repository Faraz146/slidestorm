import { motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import { Trophy, Medal, Award, ScrollText } from 'lucide-react';

export function Prizes() {
  const prizes = [
    {
      rank: '1st',
      amount: '₹2,000',
      icon: Trophy,
      color: 'from-amber-400 to-yellow-500',
      glowColor: 'rgba(251, 191, 36, 0.4)',
      size: 'lg',
    },
    {
      rank: '2nd',
      amount: '₹1,500',
      icon: Medal,
      color: 'from-gray-300 to-gray-400',
      glowColor: 'rgba(209, 213, 219, 0.4)',
      size: 'md',
    },
    {
      rank: '3rd',
      amount: '₹1,000',
      icon: Award,
      color: 'from-orange-400 to-amber-600',
      glowColor: 'rgba(251, 146, 60, 0.4)',
      size: 'md',
    },
  ];

  return (
    <section id="prizes" className="relative py-20 sm:py-28 lg:py-32">
      {/* Background Accent */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 30%, rgba(251, 191, 36, 0.15) 0%, transparent 60%)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Exciting <span className="text-gradient">Prizes</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Compete for amazing rewards and recognition
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-400 mx-auto rounded-full mt-6" />
        </AnimatedSection>

        {/* Prizes Grid */}
        <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8 items-end mb-12">
          {prizes.map((prize, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -12, scale: 1.02 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative glass rounded-3xl p-8 text-center border border-white/10 hover:border-white/20 transition-all duration-500 ${
                  prize.size === 'lg' ? 'md:py-12' : ''
                }`}
                style={{
                  boxShadow: `0 0 0 ${prize.glowColor}`,
                }}
              >
                {/* Glow Effect */}
                <div 
                  className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    boxShadow: `0 0 60px ${prize.glowColor}`,
                  }}
                />

                <div className="relative z-10">
                  {/* Rank Badge */}
                  <div className={`inline-block px-4 py-1 rounded-full bg-gradient-to-r ${prize.color} text-white font-bold text-sm mb-6`}>
                    {prize.rank} Prize
                  </div>

                  {/* Trophy Icon */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className={`w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br ${prize.color} flex items-center justify-center ${
                      prize.size === 'lg' ? 'md:w-32 md:h-32' : ''
                    }`}
                    style={{ boxShadow: `0 0 40px ${prize.glowColor}` }}
                  >
                    <prize.icon className={`w-12 h-12 text-white ${prize.size === 'lg' ? 'md:w-16 md:h-16' : ''}`} />
                  </motion.div>

                  {/* Amount */}
                  <div className={`text-4xl sm:text-5xl font-black text-white mb-2 ${prize.size === 'lg' ? 'md:text-6xl' : ''}`}>
                    {prize.amount}
                  </div>

                  {/* Trophy Label */}
                  <p className="text-gray-400">
                    + Trophy & Certificate
                  </p>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Participation Certificate */}
        <AnimatedSection delay={0.4}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
            className="glass rounded-2xl p-6 sm:p-8 text-center border border-blue-500/30"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center">
                <ScrollText className="w-7 h-7 text-blue-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">
                  Certificates for All Participants
                </h3>
                <p className="text-gray-400">
                  Every participant will receive a certificate of participation
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatedSection>
      </div>
    </section>
  );
}
