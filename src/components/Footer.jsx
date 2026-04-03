import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-950 text-white relative overflow-hidden py-12 md:py-16">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-3 md:mb-4">
              Manya Bhamri
            </h3>
            <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
              Digital marketer, content creator, and brand strategist crafting meaningful connections between brands and audiences.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-3 md:mb-4 text-base md:text-lg text-white">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Services', 'Portfolio'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-gray-400 hover:text-cyan-400 transition-colors text-xs md:text-sm"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-3 md:mb-4 text-base md:text-lg text-white">Services</h4>
            <ul className="space-y-2">
              {['Social Media Management', 'Video Content', 'Ad Campaigns', 'Brand Strategy'].map((service) => (
                <li key={service}>
                  <span className="text-gray-400 text-xs md:text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Connect */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold mb-4 text-lg">Connect</h4>
            <div className="flex gap-4">
              {[
                { icon: '�', label: 'Instagram', href: 'https://instagram.com' },
                { icon: '🔗', label: 'LinkedIn', href: 'https://linkedin.com' },
                { icon: '✉️', label: 'Email', href: 'mailto:manyabhamri@gmail.com' },
                { icon: '📱', label: 'Phone', href: 'tel:+918815570884' }
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  title={social.label}
                  target={social.label !== 'Email' && social.label !== 'Phone' ? '_blank' : undefined}
                  rel={social.label !== 'Email' && social.label !== 'Phone' ? 'noopener noreferrer' : undefined}
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-2xl hover:text-blue-400 transition-colors"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent mb-8"></div>
        
        {/* Bottom Footer */}
        <div className="text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} Manya Bhamri. All rights reserved. | Crafted with creativity and passion.</p>
        </div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm"
        >
          <p>&copy; {currentYear} Social Media Manager Portfolio. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;