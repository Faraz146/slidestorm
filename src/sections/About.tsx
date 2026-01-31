import { motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import { GlassCard } from '@/components/GlassCard';
import { Presentation, Users, Award, Lightbulb } from 'lucide-react';

export function About() {
  const features = [
    {
      icon: Presentation,
      title: 'Poster Presentation',
      description: 'Showcase your research through creative visual design',
    },
    {
      icon: Lightbulb,
      title: 'Slide Presentation',
      description: 'Present your ideas with compelling PowerPoint slides',
    },
    {
      icon: Users,
      title: 'Inter-Collegiate',
      description: 'Compete with talented students from various colleges',
    },
    {
      icon: Award,
      title: 'Exciting Prizes',
      description: 'Win cash prizes, trophies, and certificates',
    },
  ];

  return (
    <section id="about" className="relative py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            About the <span className="text-gradient">Event</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-400 mx-auto rounded-full" />
        </AnimatedSection>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left: Text Content */}
          <StaggerContainer className="space-y-6">
            <StaggerItem>
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed">
                <span className="text-blue-400 font-semibold">SLIDE STORM 1.0</span> is a 
                one-day inter-collegiate competition that brings together creative minds 
                and technical expertise. Participants will showcase their innovative ideas 
                through compelling posters and engaging slide presentations.
              </p>
            </StaggerItem>
            
            <StaggerItem>
              <p className="text-lg text-gray-400 leading-relaxed">
                This event is organized by the{' '}
                <span className="text-white font-medium">
                  Department of B.Sc. Information Technology
                </span>{' '}
                at AIKTC, providing a platform for students to demonstrate their 
                understanding of IT trends, research capabilities, and presentation skills.
              </p>
            </StaggerItem>

            <StaggerItem>
              <div className="glass rounded-xl p-6 border-l-4 border-blue-500">
                <p className="text-white font-medium text-lg">
                  Whether you're passionate about visual storytelling or love diving deep 
                  into technical research, SLIDE STORM 1.0 is your stage to shine!
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>

          {/* Right: Event Poster Image */}
          <AnimatedSection delay={0.2}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-blue-400/20 rounded-3xl blur-xl" />
              <div className="relative glass-strong rounded-2xl overflow-hidden">
                <img
                  src="/images/event-poster.png"
                  alt="SLIDE STORM 1.0 Event Poster"
                  className="w-full h-auto object-cover"
                />
              </div>
            </motion.div>
          </AnimatedSection>
        </div>

        {/* Features Grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <StaggerItem key={index}>
              <GlassCard className="h-full text-center p-6">
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center">
                  <feature.icon className="w-7 h-7 text-blue-400" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400">
                  {feature.description}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
