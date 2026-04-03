import { motion } from 'framer-motion';

const Portfolio = () => {
  const projects = [
    {
      title: 'Coffee Cup Production (CCP)',
      desc: 'Managed Instagram page, directed and edited video content, authored professional LinkedIn posts, and successfully ran Meta Ads to drive brand reach.',
      image: 'https://via.placeholder.com/400x300?text=CCP&bg=8B4513&fg=FFF',
      tags: ['Instagram', 'LinkedIn', 'Meta Ads', 'Video'],
      stats: 'Ongoing'
    },
    {
      title: 'Shalvika - Jewellery E-Commerce',
      desc: 'Founded and managed an independent e-commerce jewellery brand with end-to-end logistics, website administration, and targeted social media campaigns.',
      image: 'https://via.placeholder.com/400x300?text=Shalvika&bg=FFD700&fg=000',
      tags: ['E-Commerce', 'Social Media', 'Content', 'Website'],
      stats: 'Founder'
    },
    {
      title: 'Content Production Agencies',
      desc: 'Collaborated with Salt Media Agency and Social Shapers on high-quality video production, content editing, and visual storytelling for diverse clients.',
      image: 'https://via.placeholder.com/400x300?text=Media&bg=9370DB&fg=FFF',
      tags: ['Video Production', 'Editing', 'Cinematography'],
      stats: 'Multiple Clients'
    }
  ];

  return (
    <section id="portfolio" className="py-16 md:py-32 bg-gradient-to-b from-gray-950 via-slate-900 to-gray-950 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-72 md:w-96 h-72 md:h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 md:w-96 h-72 md:h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4 md:mb-6">Featured Projects</h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Showcasing the brands and projects I've worked with, demonstrating expertise in social media management, content creation, and digital marketing strategy.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-gradient-to-br from-slate-800 to-slate-800/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-cyan-400/30 hover:border-cyan-300 backdrop-blur-sm"
            >
              <div className="relative overflow-hidden h-56 bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-6">
                  <span className="text-white font-bold text-2xl">{project.stats}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">{project.title}</h3>
                <p className="text-gray-300 mb-4 leading-relaxed text-sm md:text-base">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ scale: 1.05 }}
                      className="bg-gradient-to-r from-cyan-500/30 to-blue-500/30 text-cyan-300 px-3 py-1 rounded-full text-xs md:text-sm font-medium hover:from-cyan-500/50 hover:to-blue-500/50 transition-colors cursor-pointer border border-cyan-400/50"
                    >
                      {tag}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;