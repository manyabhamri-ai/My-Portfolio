import { motion } from 'framer-motion';

const Services = () => {
  const services = [
    {
      title: 'Social Media Strategy',
      desc: 'Comprehensive strategies tailored to your brand goals and target audience.',
      icon: '📊',
      gradient: 'from-blue-600 to-blue-400'
    },
    {
      title: 'Content Creation',
      desc: 'Engaging posts, stories, and campaigns that drive engagement and conversions.',
      icon: '🎨',
      gradient: 'from-purple-600 to-purple-400'
    },
    {
      title: 'Advertisement Campaigns',
      desc: 'Targeted ad campaigns across platforms for maximum ROI.',
      icon: '📢',
      gradient: 'from-pink-600 to-pink-400'
    },
    {
      title: 'Community Management',
      desc: 'Building and nurturing online communities around your brand.',
      icon: '👥',
      gradient: 'from-green-600 to-green-400'
    },
    {
      title: 'Analytics & Reporting',
      desc: 'Detailed insights and reports to track performance and growth.',
      icon: '📈',
      gradient: 'from-orange-600 to-orange-400'
    },
    {
      title: 'Influencer Partnerships',
      desc: 'Connecting brands with relevant influencers for authentic promotion.',
      icon: '🤝',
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
    <section id="services" className="py-32 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-200/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-6">My Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Professional social media management and advertisement services to elevate your brand presence and achieve your goals.
          </p>
        </motion.div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.title}
              variants={itemVariants}
              whileHover={{ y: -15, boxShadow: '0 30px 60px rgba(0,0,0,0.15)' }}
              className="group relative bg-white p-8 rounded-2xl border border-gray-200 overflow-hidden transition-all cursor-pointer"
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>

              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                className="relative z-10 text-6xl mb-4 inline-block"
              >
                {service.icon}
              </motion.div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors">
                {service.desc}
              </p>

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