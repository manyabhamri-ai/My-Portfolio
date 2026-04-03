import { motion } from 'framer-motion';
import { Suspense, lazy } from 'react';

const ThreeDScene = lazy(() => import('./ThreeDScene'));

const LoadingSpinner = () => (
  <div className="text-center flex flex-col items-center justify-center h-full">
    <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-400/30 border-t-cyan-400 mb-4"></div>
    <p className="text-gray-400 text-sm">Loading 3D...</p>
  </div>
);

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-900 relative overflow-hidden pt-24 md:pt-28 pb-12">
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 md:-top-60 md:-right-60 w-72 md:w-96 h-72 md:h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 md:-bottom-60 md:-left-60 w-72 md:w-96 h-72 md:h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-violet-400 font-bold mb-3 md:mb-4 uppercase tracking-widest text-xs md:text-sm"
            >
              Welcome to my portfolio
            </motion.p>
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight">
              Digital Marketing
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                & Creative
              </span>
              <span className="block bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent">
                Content Creator
              </span>
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-gray-300 mb-6 md:mb-8 leading-relaxed max-w-lg">
              Passionate about crafting compelling content, managing impactful social media campaigns, and driving brand engagement through strategic storytelling and data-driven marketing.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 w-full sm:w-auto">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(59, 130, 246, 0.6)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold hover:shadow-lg transition-all text-sm md:text-base"
              >
                View My Work
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(34, 197, 94, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-emerald-400 text-emerald-300 px-6 md:px-8 py-3 md:py-4 rounded-xl font-bold hover:bg-emerald-400/10 transition-all text-sm md:text-base"
              >
                Get In Touch
              </motion.button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-64 sm:h-80 md:h-96 lg:h-full min-h-64 w-full"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-600/30 to-purple-600/30 rounded-2xl blur-xl"></div>
            <div className="relative h-full bg-gradient-to-br from-cyan-500/15 to-purple-500/15 border-2 border-cyan-400/30 rounded-2xl flex items-center justify-center backdrop-blur-md overflow-hidden">
              <Suspense fallback={<LoadingSpinner />}>
                <ThreeDScene />
              </Suspense>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
