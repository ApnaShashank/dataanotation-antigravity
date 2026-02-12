import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import { HiSparkles, HiCheckCircle } from 'react-icons/hi2';

const PricingPilot = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });

  const pricingTiers = [
    { type: 'Image Labeling', range: '$0.02 – $0.50', unit: 'per image', examples: 'Bounding boxes, segmentation, classification' },
    { type: '3D Point Cloud', range: '$1 – $8', unit: 'per scan', examples: 'LiDAR, depth maps, digital twins' },
    { type: 'LLM / RLHF', range: '$15 – $45', unit: 'per hour', examples: 'Preference ranking, safety review, red-teaming' },
    { type: 'Video Annotation', range: '$0.10 – $2', unit: 'per frame', examples: 'Temporal tracking, activity recognition' },
  ];

  return (
    <section id="pricing" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Dark background */}
      <div className="absolute inset-0 dark-mesh-bg" />
      <div className="absolute inset-0 noise-overlay" />

      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-indigo-400" />
              <span className="text-indigo-300 font-semibold text-sm uppercase tracking-wider font-display">
                Zero Risk, Insane Quality
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold tracking-tight text-white leading-tight">
              500 samples.
              <br />
              <span className="bg-gradient-to-r from-indigo-300 via-cyan-300 to-indigo-300 bg-clip-text text-transparent">
                Completely free.
              </span>
            </h2>

            <p className="text-lg text-indigo-200/70 mt-6 leading-relaxed max-w-md">
              No strings attached. We label 500 samples of your data — for free.
              You only pay when you're convinced the quality is unmatched.
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <motion.button
                whileHover={{ scale: 1.03, y: -2, boxShadow: '0 20px 50px -10px rgba(255,255,255,0.2)' }}
                whileTap={{ scale: 0.97 }}
                className="bg-white text-slate-900 px-8 py-4 rounded-full font-semibold flex items-center gap-2.5 shadow-2xl text-base cursor-pointer"
              >
                <HiSparkles className="text-indigo-600" />
                Claim Free Pilot
                <FaArrowRight className="text-sm" />
              </motion.button>
              <motion.button
                whileHover={{ borderColor: '#fff', color: '#fff' }}
                whileTap={{ scale: 0.97 }}
                className="border-2 border-indigo-400/50 text-indigo-200 px-8 py-4 rounded-full font-semibold transition-all duration-300 cursor-pointer"
              >
                Talk to Sales
              </motion.button>
            </div>

            <div className="flex items-center gap-4 mt-8">
              {['No credit card', 'No commitment', '48h delivery'].map((item, i) => (
                <div key={i} className="flex items-center gap-1.5 text-sm text-indigo-300/60">
                  <HiCheckCircle className="text-indigo-400" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Pricing cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-3"
          >
            {pricingTiers.map((tier, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                whileHover={{ x: -4, borderColor: 'rgba(129, 140, 248, 0.4)' }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-5 flex items-center justify-between gap-4 transition-all duration-300 group cursor-pointer"
              >
                <div>
                  <h4 className="font-display font-semibold text-white group-hover:text-indigo-300 transition-colors">
                    {tier.type}
                  </h4>
                  <p className="text-xs text-indigo-300/50 mt-0.5">{tier.examples}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-display font-bold text-lg text-white">{tier.range}</p>
                  <p className="text-xs text-indigo-300/50">{tier.unit}</p>
                </div>
              </motion.div>
            ))}

            <div className="pt-4 text-center">
              <p className="text-xs text-indigo-300/40 italic">
                Pricing varies by domain complexity, annotation type, and volume. Enterprise discounts available.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PricingPilot;
