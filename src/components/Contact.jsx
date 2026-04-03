import { motion } from 'framer-motion';
import { useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Replace with your EmailJS service details
      await emailjs.send(
        'YOUR_SERVICE_ID',
        'YOUR_TEMPLATE_ID',
        formData,
        'YOUR_PUBLIC_KEY'
      );
      setSubmitMessage('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setSubmitMessage('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-32 bg-gradient-to-b from-indigo-950 via-slate-900 to-gray-950 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-10 md:top-20 right-0 md:right-10 w-72 md:w-96 h-72 md:h-96 bg-blue-500/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 md:bottom-20 left-0 md:left-10 w-72 md:w-96 h-72 md:h-96 bg-purple-500/15 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4 md:mb-6">Let's Create Together</h2>
          <p className="text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Have a project in mind? Let's discuss how I can help elevate your brand through strategic content creation, social media management, and digital marketing. Reach out and let's create something amazing together.
          </p>
        </motion.div>
        <div className="max-w-2xl mx-auto">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-gradient-to-br from-slate-800 to-slate-800/50 p-6 md:p-8 lg:p-12 rounded-2xl shadow-2xl border border-cyan-400/30 backdrop-blur-sm"
          >
            <div className="mb-6 md:mb-8">
              <label htmlFor="name" className="block text-white font-semibold mb-2 md:mb-3 text-base md:text-lg">Full Name</label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your Name"
                className="w-full px-4 md:px-6 py-2 md:py-3 border-2 border-cyan-400/50 bg-slate-700/50 text-white placeholder-gray-400 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all outline-none text-sm md:text-lg font-medium"
              />
            </div>
            <div className="mb-6 md:mb-8">
              <label htmlFor="email" className="block text-white font-semibold mb-2 md:mb-3 text-base md:text-lg">Email Address</label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
                className="w-full px-4 md:px-6 py-2 md:py-3 border-2 border-cyan-400/50 bg-slate-700/50 text-white placeholder-gray-400 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all outline-none text-sm md:text-lg font-medium"
              />
            </div>
            <div className="mb-6 md:mb-8">
              <label htmlFor="message" className="block text-white font-semibold mb-2 md:mb-3 text-base md:text-lg">Message</label>
              <motion.textarea
                whileFocus={{ scale: 1.02 }}
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell me about your project..."
                rows={6}
                className="w-full px-4 md:px-6 py-2 md:py-3 border-2 border-cyan-400/50 bg-slate-700/50 text-white placeholder-gray-400 rounded-xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition-all outline-none text-sm md:text-lg font-medium resize-none"
              ></motion.textarea>
            </div>
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(59, 130, 246, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 md:py-4 px-4 md:px-6 rounded-xl font-bold text-base md:text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </motion.button>
            {submitMessage && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-6 text-center text-base md:text-lg font-semibold ${submitMessage.includes('successfully') ? 'text-emerald-400' : 'text-red-400'}`}
              >
                {submitMessage}
              </motion.p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;