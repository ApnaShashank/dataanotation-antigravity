import React, { useEffect, useRef } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';
import {
  HiBeaker,
  HiScale,
  HiGlobeAlt,
  HiShoppingBag,
  HiVideoCamera,
  HiCube,
  HiLanguage,
  HiChartBar,
} from 'react-icons/hi2';

const niches = [
  {
    icon: HiBeaker,
    title: 'Medical Imaging',
    desc: 'X-ray, CT, histopathology — radiologist-in-the-loop annotation with sub-pixel precision.',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&auto=format&fit=crop&q=80',
    tag: 'Healthcare AI',
    accent: 'from-indigo-600 to-indigo-400',
    bgAccent: 'bg-indigo-50',
  },
  {
    icon: HiScale,
    title: 'Legal NLP',
    desc: 'Contracts, case laws, compliance — attorney-level precision for legal document intelligence.',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&auto=format&fit=crop&q=80',
    tag: 'LegalTech',
    accent: 'from-slate-700 to-slate-500',
    bgAccent: 'bg-slate-50',
  },
  {
    icon: HiGlobeAlt,
    title: 'Agricultural AI',
    desc: 'Crop disease detection, drone orthomosaics, yield estimation with agronomist expertise.',
    image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=400&auto=format&fit=crop&q=80',
    tag: 'AgriTech',
    accent: 'from-emerald-600 to-emerald-400',
    bgAccent: 'bg-emerald-50',
  },
  {
    icon: HiShoppingBag,
    title: 'Retail & E-Commerce',
    desc: 'Fashion tagging, attribute extraction, visual search — product catalog intelligence.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&auto=format&fit=crop&q=80',
    tag: 'Commerce AI',
    accent: 'from-amber-600 to-amber-400',
    bgAccent: 'bg-amber-50',
  },
  {
    icon: HiVideoCamera,
    title: 'Video Surveillance',
    desc: 'Security footage, anomaly detection, temporal annotations for activity recognition.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&auto=format&fit=crop&q=80',
    tag: 'Security AI',
    accent: 'from-rose-600 to-rose-400',
    bgAccent: 'bg-rose-50',
  },
  {
    icon: HiCube,
    title: 'Robotics & 3D',
    desc: 'Point clouds, digital twins, SAM-assisted segmentation for autonomous systems.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&auto=format&fit=crop&q=80',
    tag: '3D Vision',
    accent: 'from-cyan-600 to-cyan-400',
    bgAccent: 'bg-cyan-50',
  },
  {
    icon: HiLanguage,
    title: 'Low-Resource LLMs',
    desc: 'Dravidian, African languages, dialects — building inclusivity into language models.',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&auto=format&fit=crop&q=80',
    tag: 'NLP',
    accent: 'from-purple-600 to-purple-400',
    bgAccent: 'bg-purple-50',
  },
  {
    icon: HiChartBar,
    title: 'Scientific Data',
    desc: 'Protein folding, materials science, genomics — PhD-level annotation pipelines.',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=400&auto=format&fit=crop&q=80',
    tag: 'BioTech',
    accent: 'from-blue-600 to-blue-400',
    bgAccent: 'bg-blue-50',
  },
];

const NicheGrid = () => {
  const controls = useAnimation();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (inView) controls.start('visible');
  }, [controls, inView]);

  return (
    <section id="verticals" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent" />
      <div className="absolute top-40 right-0 w-80 h-80 bg-indigo-100/20 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-indigo-600" />
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider font-display">
              Niche Verticals
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold tracking-tight text-slate-900 leading-tight">
            Choose your vertical,
            <br />
            <span className="gradient-text">we dominate it.</span>
          </h2>
          <p className="text-lg text-slate-500 mt-4 leading-relaxed">
            Scale AI owns generic. We own deep expertise. Pick any niche — we deliver 2× accuracy
            with domain-specific annotation workflows.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {niches.map((niche, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className="group relative bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-indigo-200/60 shadow-sm hover:shadow-xl hover:shadow-indigo-100/30 transition-all duration-300 cursor-pointer"
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={niche.image}
                  alt={niche.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className={`absolute top-3 left-3 ${niche.bgAccent} text-xs font-semibold px-2.5 py-1 rounded-full text-slate-700`}>
                  {niche.tag}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${niche.accent} flex items-center justify-center shadow-sm`}>
                    <niche.icon className="text-white text-lg" />
                  </div>
                  <h3 className="font-display font-semibold text-base text-slate-800 group-hover:text-indigo-700 transition-colors">
                    {niche.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-500 leading-relaxed">{niche.desc}</p>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-indigo-600 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Explore workflow <FaArrowRight className="text-[9px]" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NicheGrid;
