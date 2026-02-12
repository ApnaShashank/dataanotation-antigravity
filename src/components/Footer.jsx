import React from 'react';
import { motion } from 'framer-motion';
import { FaLinkedin, FaTwitter, FaGithub } from 'react-icons/fa';
import { HiArrowUp } from 'react-icons/hi2';

const footerLinks = {
  Product: ['Platform', 'Annotation Tools', 'Quality Dashboard', 'API Docs'],
  Verticals: ['Medical Imaging', 'Legal NLP', 'Agricultural AI', 'Robotics & 3D'],
  Company: ['About', 'Careers', 'Blog', 'Contact'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Data Security'],
};

const Footer = () => {
  return (
    <footer className="relative bg-white border-t border-slate-100">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-cyan-600 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-base font-display">A</span>
              </div>
              <div>
                <p className="font-display font-bold text-slate-900 tracking-tight">Antigravity</p>
                <p className="text-[9px] text-indigo-500 font-medium tracking-widest uppercase -mt-0.5">Data Labs</p>
              </div>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-6 max-w-xs">
              Niche data labeling infrastructure for teams building domain-specific AI.
            </p>
            <div className="flex gap-3">
              {[FaTwitter, FaLinkedin, FaGithub].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -2, scale: 1.1 }}
                  className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-indigo-50 flex items-center justify-center text-slate-400 hover:text-indigo-600 transition-colors"
                >
                  <Icon className="text-sm" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-semibold text-sm text-slate-800 mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-500 hover:text-indigo-700 transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-400">
            © 2026 Antigravity Data Labs. Built like Scale, but for your domain.
          </p>

          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-indigo-600 transition-colors cursor-pointer"
          >
            Back to top <HiArrowUp />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
