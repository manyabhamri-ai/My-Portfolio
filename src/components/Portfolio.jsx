import { motion } from 'framer-motion';

const Portfolio = () => {
  const projects = [
    {
      title: 'Brand Awareness Campaign',
      desc: 'Increased brand visibility by 300% across social platforms',
      image: 'https://via.placeholder.com/400x300?text=Campaign+1&bg=0066FF&fg=FFF',
      tags: ['Instagram', 'Facebook', 'TikTok'],
      stats: '300% Growth'
    },
    {
      title: 'Product Launch',
      desc: 'Successful launch campaign driving 50K+ engagements',
      image: 'https://via.placeholder.com/400x300?text=Campaign+2&bg=FF00FF&fg=FFF',
      tags: ['Twitter', 'LinkedIn', 'Stories'],
      stats: '50K+ Engagements'
    },
    {
      title: 'Influencer Collaboration',
      desc: 'Partnership campaign reaching 1M+ audience impressions',
      image: 'https://via.placeholder.com/400x300?text=Campaign+3&bg=FF6600&fg=FFF',
      tags: ['Influencers', 'YouTube', 'Instagram'],
      stats: '1M+ Impressions'
    }
  ];

  return (
    <section id="portfolio" className="py-32 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-6">Featured Work</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Showcasing successful campaigns and projects that delivered outstanding results for my clients.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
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
                <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">{project.title}</h3>
                <p className="text-gray-600 mb-4 leading-relaxed">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <motion.span
                      key={tag}
                      whileHover={{ scale: 1.05 }}
                      className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium hover:from-blue-200 hover:to-purple-200 transition-colors cursor-pointer"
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