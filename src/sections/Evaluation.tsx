import { motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import { TrendingUp, Brain, Lightbulb, Eye } from 'lucide-react';

export function Evaluation() {
  const criteria = [
    {
      icon: TrendingUp,
      title: 'IT Trend Relevance',
      description: 'How well does your presentation align with current and emerging IT trends? Demonstrate awareness of industry developments and technological advancements.',
      color: 'from-blue-500 to-cyan-500',
      number: '01',
    },
    {
      icon: Brain,
      title: 'Depth of Understanding',
      description: 'Showcase your comprehensive knowledge of the subject matter. Present well-researched content with accurate technical details and clear explanations.',
      color: 'from-purple-500 to-pink-500',
      number: '02',
    },
    {
      icon: Lightbulb,
      title: 'Originality & Innovation',
      description: 'Bring fresh perspectives and creative approaches to your topic. Original ideas, unique solutions, and innovative thinking will set you apart.',
      color: 'from-amber-500 to-orange-500',
      number: '03',
    },
    {
      icon: Eye,
      title: 'Visual & Presentation Skills',
      description: 'Create visually appealing designs and deliver engaging presentations. Clear communication, confident delivery, and professional aesthetics matter.',
      color: 'from-emerald-500 to-green-500',
      number: '04',
    },
  ];

  return (
    <section id="evaluation" className="relative py-20 sm:py-28 lg:py-32">
      {/* Background Accent */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(ellipse at 30% 70%, rgba(139, 92, 246, 0.2) 0%, transparent 50%)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Evaluation <span className="text-gradient">Criteria</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Your submissions will be judged based on these key parameters
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-400 mx-auto rounded-full mt-6" />
        </AnimatedSection>

        {/* Criteria Grid */}
        <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {criteria.map((criterion, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group relative glass rounded-2xl p-6 h-full border border-white/10 hover:border-white/20 transition-all duration-500"
              >
                {/* Number Badge */}
                <div className={`absolute -top-3 -right-3 w-10 h-10 rounded-full bg-gradient-to-br ${criterion.color} flex items-center justify-center text-white font-bold text-sm shadow-lg`}>
                  {criterion.number}
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 10 }}
                  transition={{ duration: 0.3 }}
                  className={`w-14 h-14 mb-5 rounded-xl bg-gradient-to-br ${criterion.color} bg-opacity-20 flex items-center justify-center`}
                  style={{ background: `linear-gradient(135deg, ${criterion.color.includes('blue') ? 'rgba(59, 130, 246, 0.2)' : criterion.color.includes('purple') ? 'rgba(139, 92, 246, 0.2)' : criterion.color.includes('amber') ? 'rgba(245, 158, 11, 0.2)' : 'rgba(16, 185, 129, 0.2)'} 0%, transparent 100%)` }}
                >
                  <criterion.icon className={`w-7 h-7 ${criterion.color.includes('blue') ? 'text-blue-400' : criterion.color.includes('purple') ? 'text-purple-400' : criterion.color.includes('amber') ? 'text-amber-400' : 'text-emerald-400'}`} />
                </motion.div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-3 group-hover:text-blue-400 transition-colors duration-300">
                  {criterion.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-400 leading-relaxed">
                  {criterion.description}
                </p>

                {/* Hover Glow */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${criterion.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Bottom Note */}
        <AnimatedSection delay={0.5} className="mt-12 text-center">
          <div className="glass rounded-xl px-6 py-4 inline-block">
            <p className="text-gray-400">
              <span className="text-blue-400 font-medium">Pro Tip:</span> Focus on creating a balance between technical depth and visual appeal for the best results!
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
