import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiRocketLaunch, HiUserGroup, HiCheckBadge, HiCpuChip, HiChartBarSquare, HiShieldCheck } from 'react-icons/hi2';

const steps = [
  {
    phase: 'Niche Validation',
    desc: '20 deep customer interviews → define the exact labeling MVP your niche needs.',
    icon: HiRocketLaunch,
    detail: 'Week 1–2',
  },
  {
    phase: 'Zero-Code Ops',
    desc: 'Label Studio + Google Sheets + WhatsApp. Manual-first, zero overhead.',
    icon: HiUserGroup,
    detail: 'Week 2–4',
  },
  {
    phase: 'Free Pilot Insanity',
    desc: '500 samples completely free. Overdeliver on speed, accuracy, and communication.',
    icon: HiCheckBadge,
    detail: 'Week 4–6',
  },
  {
    phase: 'AI-Assisted Labeling',
    desc: 'YOLO, SAM, Whisper pre-label → humans only correct edges. 5× throughput.',
    icon: HiCpuChip,
    detail: 'Month 2–3',
  },
  {
    phase: 'Internal Dashboard',
    desc: 'React + Node platform. Annotator queue, QA loops, real-time accuracy tracking.',
    icon: HiChartBarSquare,
    detail: 'Month 3–6',
  },
  {
    phase: 'Scale Workforce',
    desc: '10 → 100+ annotators. Team leads, SOPs, domain certification programs.',
    icon: HiShieldCheck,
    detail: 'Month 6–12',
  },
];

const Process = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section id="process" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-indigo-50/30 to-white" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
      <div className="absolute bottom-0 right-20 w-72 h-72 bg-cyan-100/15 rounded-full blur-3xl" />
      <div className="absolute top-20 left-10 w-64 h-64 bg-indigo-100/15 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-indigo-600" />
            <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider font-display">
              From Zero to Scale
            </span>
            <div className="w-8 h-px bg-indigo-600" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold tracking-tight text-slate-900">
            Built like a{' '}
            <span className="gradient-text">$7B company.</span>
            <br />
            Started with Excel.
          </h2>
          <p className="text-lg text-slate-500 mt-4">
            Scale AI didn't start as a platform. They started as a service. We follow the same DNA — but in your niche.
          </p>
        </motion.div>

        {/* Steps timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-200 via-indigo-300 to-cyan-200 hidden md:block" />

          <div className="space-y-8 lg:space-y-12">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 * i }}
                className={`relative flex flex-col lg:flex-row items-start lg:items-center gap-6 ${
                  i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content card */}
                <div className={`flex-1 ${i % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:text-left lg:pl-12'}`}>
                  <motion.div
                    whileHover={{ y: -4, boxShadow: '0 20px 40px -10px rgba(99, 102, 241, 0.15)' }}
                    className="bg-white/80 backdrop-blur-sm border border-slate-100 rounded-2xl p-6 shadow-sm hover:border-indigo-200/60 transition-all duration-300 inline-block"
                  >
                    <div className={`flex items-center gap-3 mb-2 ${i % 2 === 0 ? 'lg:justify-end' : ''}`}>
                      <span className="text-xs font-bold text-indigo-500 bg-indigo-50 px-2.5 py-1 rounded-full">
                        {step.detail}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-slate-800 mb-1">
                      {step.phase}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed max-w-sm">{step.desc}</p>
                  </motion.div>
                </div>

                {/* Center circle */}
                <div className="absolute left-6 lg:left-1/2 -translate-x-1/2 hidden md:flex">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.2 + i * 0.15, type: 'spring', stiffness: 200 }}
                    className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-600 flex items-center justify-center shadow-lg shadow-indigo-300/30 z-10"
                  >
                    <step.icon className="text-white text-xl" />
                  </motion.div>
                </div>

                {/* Spacer for other side */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1 }}
          className="mt-20 text-center"
        >
          <div className="inline-block bg-white/70 backdrop-blur-sm border border-indigo-100/50 rounded-2xl p-8 shadow-sm max-w-3xl">
            <p className="text-slate-700 text-lg italic font-light leading-relaxed">
              "Scale AI reached $7B by owning the data layer. We're building the same moat — but for verticals they're too big to care about."
            </p>
            <p className="text-indigo-600 font-display font-semibold text-sm mt-3">— Antigravity Founding Team</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
