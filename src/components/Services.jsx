import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: 'Social Media Management',
      desc: 'Instagram, Facebook, Twitter, LinkedIn, TikTok - full management and content calendar execution.',
      icon: '📱',
      gradient: 'from-blue-600 to-blue-400'
    },
    {
      title: 'Video Production & Editing',
      desc: 'Cinematography, video editing, reels, shorts - high-quality visual content creation.',
      icon: '🎬',
      gradient: 'from-purple-600 to-purple-400'
    },
    {
      title: 'Content Strategy & Creation',
      desc: 'Compelling copywriting, graphics design, and content calendars aligned with brand goals.',
      icon: '✍️',
      gradient: 'from-pink-600 to-pink-400'
    },
    {
      title: 'Paid Advertising & Campaigns',
      desc: 'Meta Ads, Google Ads, LinkedIn Ads - targeted campaigns with ROI optimization.',
      icon: '📊',
      gradient: 'from-green-600 to-green-400'
    },
    {
      title: 'E-Commerce Management',
      desc: 'Website management, social selling, and logistics - end-to-end e-commerce operations.',
      icon: '🛍️',
      gradient: 'from-orange-600 to-orange-400'
    },
    {
      title: 'Brand Storytelling',
      desc: 'Authentic narrative building and strategic communication for brand positioning.',
      icon: '📖',
      gradient: 'from-red-600 to-red-400'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="services" className="py-16 md:py-32 bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-10 md:top-20 left-0 md:left-10 w-72 md:w-96 h-72 md:h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 md:bottom-20 right-0 md:right-10 w-72 md:w-96 h-72 md:h-96 bg-pink-500/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4 md:mb-6">My Services</h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Comprehensive digital marketing and content creation services designed to elevate your brand, engage your audience, and drive measurable results.
          </p>
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ y: -15, boxShadow: '0 30px 60px rgba(59, 130, 246, 0.3)' }}
              className="group relative bg-gradient-to-br from-slate-800 to-slate-800/50 p-6 md:p-8 rounded-2xl border border-cyan-400/40 hover:border-cyan-300 overflow-hidden transition-all cursor-pointer backdrop-blur-sm"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-15 transition-opacity duration-300`}></div>

              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="relative z-10 text-5xl md:text-6xl mb-4 inline-block"
              >
                {service.icon}
              </motion.div>

              <h3 className="relative z-10 text-lg md:text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">{service.title}</h3>
              <p className="relative z-10 text-gray-300 leading-relaxed text-sm md:text-base">{service.desc}</p>

              {/* Bottom accent bar */}
              <div className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r ${service.gradient} group-hover:w-full transition-all duration-500`}></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
