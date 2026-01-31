import { motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';
import { FileImage, Presentation } from 'lucide-react';

export function Categories() {
  const categories = [
    {
      icon: FileImage,
      title: 'Poster Presentation',
      description: 'Transform your research into visually stunning posters that communicate complex ideas with clarity and creativity. Perfect for showcasing technical concepts, research findings, and innovative solutions.',
      color: 'from-purple-500/30 to-pink-500/30',
      borderColor: 'group-hover:border-purple-500/50',
      features: [
        'Visual storytelling',
        'Research showcase',
        'Creative design',
        'Interactive Q&A',
      ],
    },
    {
      icon: Presentation,
      title: 'Slide (PPT) Presentation',
      description: 'Deliver compelling presentations using PowerPoint slides. Demonstrate your understanding of IT trends, present your presentations, and engage the audience with your communication skills.',
      color: 'from-blue-500/30 to-cyan-500/30',
      borderColor: 'group-hover:border-blue-500/50',
      features: [
        'PowerPoint slides',
        'Live demonstration',
        'Audience engagement',
        'Q&A session',
      ],
    },
  ];

  return (
    <section id="categories" className="relative py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Competition <span className="text-gradient">Categories</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Choose your preferred format and showcase your talents
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-400 mx-auto rounded-full mt-6" />
        </AnimatedSection>

        {/* Categories Grid */}
        <StaggerContainer className="grid md:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative glass rounded-3xl p-8 sm:p-10 border border-white/10 ${category.borderColor} transition-all duration-500 overflow-hidden`}
              >
                {/* Background Gradient */}
                <div 
                  className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                />

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <motion.div
                    whileHover={{ rotate: 5, scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                    className={`w-20 h-20 mb-8 rounded-2xl bg-gradient-to-br ${category.color} flex items-center justify-center`}
                  >
                    <category.icon className="w-10 h-10 text-white" />
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                    {category.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 leading-relaxed mb-8">
                    {category.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3">
                    {category.features.map((feature, fIndex) => (
                      <div 
                        key={fIndex}
                        className="flex items-center gap-2 text-sm text-gray-300"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                        {feature}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl group-hover:opacity-100 opacity-0 transition-opacity duration-500" />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
