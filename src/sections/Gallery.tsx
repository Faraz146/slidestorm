import { motion } from 'framer-motion';
import { AnimatedSection, StaggerContainer, StaggerItem } from '@/components/AnimatedSection';

export function Gallery() {
  const images = [
    {
      src: '/images/students-collab.jpg',
      alt: 'Students collaborating on tech projects',
      caption: 'Collaborative Learning',
    },
    {
      src: '/images/presentations-abstract.jpg',
      alt: 'Abstract presentation visuals',
      caption: 'Creative Presentations',
    },
    {
      src: '/images/team-work.jpg',
      alt: 'Team working together',
      caption: 'Team Innovation',
    },
  ];

  return (
    <section id="gallery" className="relative py-20 sm:py-28 lg:py-32">
      {/* Background Accent */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(ellipse at 70% 30%, rgba(139, 92, 246, 0.15) 0%, transparent 50%)`,
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Event <span className="text-gradient">Highlights</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Experience the energy and creativity of our tech community
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-blue-400 mx-auto rounded-full mt-6" />
        </AnimatedSection>

        {/* Image Grid */}
        <StaggerContainer className="grid md:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <StaggerItem key={index}>
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden rounded-2xl glass border border-white/10"
              >
                {/* Image */}
                <div className="aspect-video overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Caption */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-0 left-0 right-0 p-4"
                >
                  <p className="text-white font-medium text-lg">{image.caption}</p>
                </motion.div>

                {/* Decorative Border */}
                <div className="absolute inset-0 border-2 border-blue-500/0 group-hover:border-blue-500/50 rounded-2xl transition-colors duration-300" />
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
