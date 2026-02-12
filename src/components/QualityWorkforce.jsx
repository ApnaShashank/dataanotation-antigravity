import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { HiCheckCircle } from 'react-icons/hi2';

const qaFeatures = [
  {
    title: 'Two-Person Review Rule',
    desc: 'Every label is verified by Annotator A, then independently reviewed by Annotator B. Disagreements go to a senior domain judge.',
  },
  {
    title: 'AI-Assisted Pre-Labeling',
    desc: 'SAM, YOLO, Whisper pre-label data. Humans only correct edge cases — 5× throughput, zero quality loss.',
  },
  {
    title: 'Domain Expert Workforce',
    desc: 'Medical residents, paralegals, agronomists, linguists. Not crowd workers — certified domain professionals.',
  },
  {
    title: 'Real-Time Accuracy Tracking',
    desc: 'Per-annotator, per-batch accuracy dashboards. SLA-driven turnaround with live audit trails.',
  },
];

const QualityWorkforce = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section id="quality" ref={ref} className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        <div className="absolute -bottom-40 -left-20 w-96 h-96 bg-indigo-100/15 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image + Stats */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-indigo-200/20">
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&auto=format&fit=crop&q=80"
                alt="Team of data annotation experts collaborating"
                className="w-full h-80 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

              {/* Overlay stats */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { value: '99.6%', label: 'QA Accuracy' },
                    { value: '500+', label: 'Expert Annotators' },
                    { value: '<4h', label: 'Avg Turnaround' },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={inView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.15 }}
                      className="text-center bg-white/10 backdrop-blur-md rounded-xl p-3 border border-white/20"
                    >
                      <p className="text-xl font-display font-bold text-white">{stat.value}</p>
                      <p className="text-[11px] text-white/70 mt-0.5">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating accuracy card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.8, type: 'spring' }}
              className="absolute -right-4 -top-4 bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-4 float-animation"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center">
                  <span className="text-white font-display font-bold text-sm">98%</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">2-Person QA</p>
                  <p className="text-xs text-slate-400">vs 86% industry avg</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-indigo-600" />
              <span className="text-indigo-600 font-semibold text-sm uppercase tracking-wider font-display">
                The Real Moat
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-slate-900 leading-tight mb-6">
              Human workforce.
              <br />
              <span className="gradient-text">Insane QA loops.</span>
            </h2>
            <p className="text-lg text-slate-500 mb-8 leading-relaxed">
              Two-person rule, senior arbitration, per-annotator accuracy tracking.
              We don't compromise — because your model can't.
            </p>

            <div className="space-y-5">
              {qaFeatures.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex gap-4 items-start group"
                >
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 group-hover:bg-indigo-100 flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors">
                    <HiCheckCircle className="text-indigo-600 text-lg" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-slate-800 mb-0.5">{feature.title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Progress bars */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9 }}
              className="mt-8 bg-slate-50/80 border border-slate-100 rounded-2xl p-5"
            >
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Live Accuracy</p>
              {[
                { label: 'Annotator A', value: 94, color: 'from-indigo-500 to-indigo-600' },
                { label: 'Reviewer B', value: 98, color: 'from-cyan-500 to-cyan-600' },
                { label: 'Final Output', value: 99.6, color: 'from-emerald-500 to-emerald-600' },
              ].map((bar, i) => (
                <div key={i} className="mb-3 last:mb-0">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-600 font-medium">{bar.label}</span>
                    <span className="font-mono text-slate-700 font-semibold">{bar.value}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${bar.value}%` } : {}}
                      transition={{ delay: 1 + i * 0.2, duration: 0.8, ease: 'easeOut' }}
                      className={`h-full bg-gradient-to-r ${bar.color} rounded-full`}
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default QualityWorkforce;
