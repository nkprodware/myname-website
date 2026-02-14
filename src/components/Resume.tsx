'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Download, FileText, ExternalLink } from 'lucide-react';

export default function Resume() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="resume" className="section-padding bg-gray-50 dark:bg-gray-900/50" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="gradient-text">Resume</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Download my resume or view it directly below
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
        >
          {/* Download Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <motion.a
              href="/resume.pdf"
              download="Nasar_Khan_Resume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-sky-500/25 transition-all"
            >
              <Download size={20} />
              Download PDF
            </motion.a>
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-8 py-3 border-2 border-sky-500 text-sky-500 font-semibold rounded-full hover:bg-sky-500 hover:text-white transition-all"
            >
              <ExternalLink size={20} />
              Open in New Tab
            </motion.a>
          </div>

          {/* PDF Preview */}
          <div className="relative bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden">
            <div className="flex items-center gap-2 bg-gray-200 dark:bg-gray-600 px-4 py-2">
              <FileText size={18} className="text-sky-500" />
              <span className="text-sm font-medium">Nasar_Khan_Resume.pdf</span>
            </div>
            <div className="aspect-[8.5/11] w-full">
              <iframe
                src="/resume.pdf"
                className="w-full h-full"
                title="Resume Preview"
              />
            </div>
          </div>

          {/* Note */}
          <p className="text-center text-sm text-gray-500 mt-4">
            Having trouble viewing? <a href="/resume.pdf" download className="text-sky-500 hover:underline">Click here to download</a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
