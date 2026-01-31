import { motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import { GlassCard } from '@/components/GlassCard';
import { UserCog, GraduationCap, Phone, Mail } from 'lucide-react';

export function Coordinators() {
  const coordinators = [
    {
      type: 'Faculty Coordinator',
      icon: UserCog,
      name: 'Mr. Anwar Patel',
      phone: '+91 97303 66308',
      phone2: '8369156188',
      color: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      type: 'Student Coordinator',
      icon: GraduationCap,
      name: 'Mr. Mohammad Shoeb',
      phone: '9987045081',
      color: 'from-purple-500/20 to-pink-500/20',
    },
  ];

  return (
    <section id="coordinators" className="relative py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Event <span className="text-gradient">Coordinators</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Get in touch with our coordinators for any queries
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-400 mx-auto rounded-full mt-6" />
        </AnimatedSection>

        {/* Coordinators Grid */}
        <StaggerContainer className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {coordinators.map((coordinator, index) => (
            <StaggerItem key={index}>
              <GlassCard className="h-full text-center p-8">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${coordinator.color} flex items-center justify-center`}
                >
                  <coordinator.icon className="w-10 h-10 text-white" />
                </motion.div>

                {/* Type */}
                <p className="text-sm text-blue-400 font-medium uppercase tracking-wider mb-2">
                  {coordinator.type}
                </p>

                {/* Name */}
                <h3 className="text-2xl font-bold text-white mb-6">
                  {coordinator.name}
                </h3>

                {/* Contact Info */}
                <div className="space-y-3">
                  <a
                    href={`tel:${coordinator.phone.replace(/\s/g, '')}`}
                    className="flex items-center justify-center gap-3 text-gray-300 hover:text-white transition-colors duration-300 group"
                  >
                    <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                      <Phone className="w-5 h-5 text-blue-400" />
                    </div>
                    <span className="text-lg">{coordinator.phone}</span>
                  </a>
                  
                  {coordinator.phone2 && (
                    <a
                      href={`tel:${coordinator.phone2}`}
                      className="flex items-center justify-center gap-3 text-gray-300 hover:text-white transition-colors duration-300 group"
                    >
                      <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/30 transition-colors">
                        <Phone className="w-5 h-5 text-blue-400" />
                      </div>
                      <span className="text-lg">{coordinator.phone2}</span>
                    </a>
                  )}
                </div>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Contact Note */}
        <AnimatedSection delay={0.4} className="mt-12 text-center">
          <div className="glass rounded-xl px-6 py-4 inline-flex items-center gap-3">
            <Mail className="w-5 h-5 text-blue-400" />
            <p className="text-gray-400">
              For any queries, feel free to contact our coordinators
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
