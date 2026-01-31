import { motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import { GlassCard } from '@/components/GlassCard';
import { Calendar, Clock, MapPin, Utensils } from 'lucide-react';

export function EventDetails() {
  const details = [
    {
      icon: Calendar,
      title: 'Date',
      value: '5 February 2026',
      color: 'from-amber-500/20 to-orange-500/20',
      iconColor: 'text-amber-400',
    },
    {
      icon: Clock,
      title: 'Time',
      value: '9:00 AM – 3:30 PM',
      subtitle: 'Meal included',
      color: 'from-blue-500/20 to-cyan-500/20',
      iconColor: 'text-blue-400',
    },
    {
      icon: MapPin,
      title: 'Venue',
      value: 'AIKTC',
      subtitle: 'New Panvel',
      color: 'from-emerald-500/20 to-green-500/20',
      iconColor: 'text-emerald-400',
    },
  ];

  return (
    <section id="details" className="relative py-20 sm:py-28 lg:py-32">
      {/* Background Accent */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(ellipse at 50% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 70%)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Event <span className="text-gradient">Details</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Mark your calendar and join us for an exciting day of innovation and learning
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-400 mx-auto rounded-full mt-6" />
        </AnimatedSection>

        {/* Details Cards */}
        <StaggerContainer className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {details.map((detail, index) => (
            <StaggerItem key={index}>
              <GlassCard className="h-full text-center relative overflow-hidden group">
                {/* Background Gradient */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${detail.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />
                
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 10, scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${detail.color} flex items-center justify-center`}
                  >
                    <detail.icon className={`w-8 h-8 ${detail.iconColor}`} />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-lg font-medium text-gray-400 mb-2 uppercase tracking-wider">
                    {detail.title}
                  </h3>

                  {/* Value */}
                  <p className="text-2xl sm:text-3xl font-bold text-white mb-1">
                    {detail.value}
                  </p>

                  {/* Subtitle */}
                  {detail.subtitle && (
                    <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
                      {detail.title === 'Time' && <Utensils className="w-4 h-4" />}
                      {detail.subtitle}
                    </p>
                  )}
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Additional Info */}
        <AnimatedSection delay={0.4} className="mt-12">
          <div className="glass rounded-2xl p-6 sm:p-8 text-center">
            <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <Utensils className="w-5 h-5 text-blue-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-400">Complimentary</p>
                  <p className="text-white font-medium">Lunch & Refreshments</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-green-400" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-gray-400">Mark the Date!</p>
                  <p className="text-white font-medium">5th February 2026</p>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
