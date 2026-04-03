import { motion } from 'framer-motion';

const About = () => {
  const features = [
    { title: 'Content Creation', desc: 'Video production, graphics design, copywriting, and engaging social content', icon: '🎨' },
    { title: 'Digital Marketing', desc: 'Social media management, Meta Ads, LinkedIn marketing, and brand strategy', icon: '📊' },
    { title: 'Video & Media', desc: 'Cinematography, video editing, photography, and visual storytelling', icon: '🎬' }
  ];

  return (
    <section id="about" className="py-16 md:py-32 bg-gradient-to-b from-gray-950 via-slate-900 to-gray-950 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-4 md:mb-6">About Me</h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            I'm Manya Bhamri, a creative digital marketer and content creator with a passion for storytelling and brand excellence. With a background in Journalism & Mass Communication (BJMC) and an MBA in Advertising & Public Relations, I specialize in developing data-driven marketing strategies, creating engaging video content, and managing impactful social media campaigns. I'm currently the founder of Shalvika, an e-commerce jewelry brand, and work as a freelance content creator and digital marketer for various brands and agencies.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {features.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.2)' }}
              className="bg-gradient-to-br from-slate-800 to-slate-800/50 p-6 md:p-8 rounded-2xl border border-cyan-400/30 hover:border-cyan-300 transition-all cursor-pointer group backdrop-blur-sm"
            >
              <div className="text-5xl md:text-6xl mb-4 group-hover:scale-110 transition-transform">{item.icon}</div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-cyan-300 transition-colors">{item.title}</h3>
              <p className="text-gray-300 leading-relaxed text-sm md:text-base">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;