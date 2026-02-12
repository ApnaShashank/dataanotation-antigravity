import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useInView } from 'framer-motion';
import { FaArrowRight, FaCheckCircle, FaPlay } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi2';

const Hero = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (inView) controls.start('visible');
  }, [controls, inView]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
  };

  return (
    <section ref={ref} className="relative min-h-screen flex items-center mesh-bg noise-overlay overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-indigo-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-200/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-100/10 rounded-full blur-3xl" />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(rgba(99,102,241,1) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,1) 1px, transparent 1px)`,
        backgroundSize: '60px 60px'
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20 lg:pt-32 lg:pb-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Left content */}
          <div className="max-w-xl">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 bg-indigo-50/80 border border-indigo-200/60 rounded-full px-4 py-2 text-sm mb-8 backdrop-blur-sm">
              <HiSparkles className="text-indigo-600" />
              <span className="font-medium text-indigo-800">Niche AI Data Infrastructure</span>
              <span className="relative flex h-2 w-2 ml-1">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
            </motion.div>

            <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-display font-bold tracking-tight leading-[1.1] text-slate-900">
              Data labeling{' '}
              <span className="relative inline-block">
                <span className="gradient-text">beyond Scale.</span>
                <motion.svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ delay: 1, duration: 0.8, ease: 'easeOut' }}
                >
                  <motion.path
                    d="M 0 6 Q 75 0 150 6 Q 225 12 300 6"
                    fill="none"
                    stroke="url(#gradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1, duration: 0.8 }}
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#4338ca" />
                      <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                  </defs>
                </motion.svg>
              </span>
            </motion.h1>

            <motion.p variants={itemVariants} className="text-lg lg:text-xl text-slate-600 mt-6 leading-relaxed">
              We don't compete on generic labeling. We build{' '}
              <span className="font-semibold text-slate-800">domain-specific annotation infrastructure</span>{' '}
              for medical, legal, and spatial AI — with insane quality and AI-assisted speed.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-8">
              <motion.button
                whileHover={{ y: -2, boxShadow: '0 20px 40px -10px rgba(79, 70, 229, 0.3)' }}
                whileTap={{ scale: 0.97 }}
                className="bg-slate-900 hover:bg-indigo-900 text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2.5 shadow-xl shadow-slate-900/20 transition-colors duration-300 text-base cursor-pointer"
              >
                Start Free Pilot
                <FaArrowRight className="text-sm" />
              </motion.button>
              <motion.button
                whileHover={{ y: -2, backgroundColor: '#f1f5f9' }}
                whileTap={{ scale: 0.97 }}
                className="border-2 border-slate-200 bg-white/80 backdrop-blur-sm px-8 py-4 rounded-full font-semibold text-slate-800 flex items-center gap-2.5 hover:border-indigo-200 transition-all duration-300 text-base cursor-pointer"
              >
                <FaPlay className="text-xs text-indigo-600" />
                Watch Demo
              </motion.button>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6 mt-10 text-sm text-slate-500">
              {[
                { text: '99.6% accuracy', color: 'text-indigo-500' },
                { text: '3–5× faster', color: 'text-cyan-500' },
                { text: 'Domain experts', color: 'text-amber-500' },
              ].map(({ text, color }, i) => (
                <div key={i} className="flex items-center gap-2">
                  <FaCheckCircle className={color} />
                  <span className="font-medium">{text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right visual — dashboard mockup with images */}
          <motion.div
            variants={itemVariants}
            className="relative hidden lg:block"
          >
            <div className="relative">
              {/* Main dashboard card */}
              <motion.div
                className="relative bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-indigo-200/30 border border-indigo-100/40 overflow-hidden"
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {/* Dashboard header */}
                <div className="p-4 border-b border-slate-100 flex items-center gap-3">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400/60" />
                    <div className="w-3 h-3 rounded-full bg-amber-400/60" />
                    <div className="w-3 h-3 rounded-full bg-green-400/60" />
                  </div>
                  <div className="flex-1 bg-slate-100 rounded-full h-6 flex items-center px-3">
                    <span className="text-xs text-slate-400">app.antigravity.ai/annotate</span>
                  </div>
                </div>

                {/* Dashboard body */}
                <div className="p-5">
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {[
                      { label: 'Labeled Today', value: '2,847', change: '+12%' },
                      { label: 'QA Score', value: '99.2%', change: '+0.3%' },
                      { label: 'Active Jobs', value: '14', change: '3 new' },
                    ].map((stat, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8 + i * 0.1 }}
                        className="bg-slate-50/80 rounded-xl p-3 border border-slate-100"
                      >
                        <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">{stat.label}</p>
                        <p className="text-lg font-bold text-slate-800 mt-0.5">{stat.value}</p>
                        <p className="text-[10px] text-emerald-600 font-medium">{stat.change}</p>
                      </motion.div>
                    ))}
                  </div>

                  {/* Image annotation preview */}
                  <div className="relative rounded-xl overflow-hidden bg-slate-900 aspect-[16/10]">
                    <img
                      src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&auto=format&fit=crop&q=80"
                      alt="Medical imaging annotation"
                      className="w-full h-full object-cover opacity-80"
                    />
                    {/* Annotation overlay boxes */}
                    <div className="absolute inset-0">
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                        className="absolute top-[15%] left-[20%] w-[30%] h-[40%] border-2 border-cyan-400 rounded-lg"
                      >
                        <span className="absolute -top-5 left-0 bg-cyan-500 text-white text-[9px] px-2 py-0.5 rounded font-medium">Anomaly A</span>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.4 }}
                        className="absolute top-[30%] left-[55%] w-[25%] h-[35%] border-2 border-indigo-400 rounded-lg"
                      >
                        <span className="absolute -top-5 left-0 bg-indigo-500 text-white text-[9px] px-2 py-0.5 rounded font-medium">Region B</span>
                      </motion.div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.6 }}
                        className="absolute bottom-[10%] left-[35%] w-[20%] h-[25%] border-2 border-amber-400 rounded-lg"
                      >
                        <span className="absolute -top-5 left-0 bg-amber-500 text-white text-[9px] px-2 py-0.5 rounded font-medium">Label C</span>
                      </motion.div>
                    </div>
                  </div>

                  {/* Bottom bar */}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex -space-x-2">
                      {['bg-indigo-400', 'bg-cyan-400', 'bg-amber-400', 'bg-emerald-400'].map((bg, i) => (
                        <div key={i} className={`w-7 h-7 ${bg} rounded-full border-2 border-white flex items-center justify-center text-white text-[9px] font-bold`}>
                          {String.fromCharCode(65 + i)}
                        </div>
                      ))}
                    </div>
                    <span className="text-xs text-slate-400">4 annotators active</span>
                  </div>
                </div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5, type: 'spring' }}
                className="absolute -right-4 top-12 bg-white rounded-xl shadow-xl shadow-slate-200/50 border border-slate-100 p-3 flex items-center gap-2.5 float-animation"
              >
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                  <FaCheckCircle className="text-emerald-600 text-sm" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-800">Batch Complete</p>
                  <p className="text-[10px] text-slate-400">500 images • 99.8%</p>
                </div>
              </motion.div>

              {/* Floating stats */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.8, type: 'spring' }}
                className="absolute -left-6 bottom-16 bg-white rounded-xl shadow-xl shadow-slate-200/50 border border-slate-100 p-3 float-animation-delay"
              >
                <p className="text-[10px] text-slate-400 font-medium">Processing Speed</p>
                <p className="text-lg font-bold text-indigo-700">3.2×</p>
                <p className="text-[10px] text-emerald-600">↑ faster than avg</p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Trusted by logos strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2 }}
          className="mt-20 pt-12 border-t border-slate-200/50"
        >
          <p className="text-center text-xs font-medium text-slate-400 uppercase tracking-widest mb-8">Trusted by teams building the future</p>
          <div className="flex flex-wrap justify-center items-center gap-10 opacity-40">
            {['OpenAI', 'Google DeepMind', 'Stanford AI Lab', 'NVIDIA', 'Meta AI'].map((name, i) => (
              <motion.span
                key={i}
                className="text-lg font-display font-bold text-slate-400 hover:text-slate-600 transition-colors cursor-default"
                whileHover={{ scale: 1.05 }}
              >
                {name}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
