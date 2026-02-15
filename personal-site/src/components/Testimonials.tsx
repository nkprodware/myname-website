'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Nasar is an exceptional developer who consistently delivers high-quality work. His expertise in React and Next.js helped us achieve our project goals ahead of schedule.",
    author: "Technical Manager",
    company: "Charles Schwab",
    role: "Project Lead",
  },
  {
    quote: "Working with Nasar was a pleasure. His attention to accessibility and performance optimization significantly improved our application's user experience.",
    author: "Product Owner",
    company: "CBC Radio-Canada",
    role: "Digital Products",
  },
  {
    quote: "Nasar's leadership skills and technical knowledge made him invaluable to our team. He mentored junior developers and always maintained the highest coding standards.",
    author: "Engineering Director",
    company: "Equitable Life Canada",
    role: "Technology",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What People <span className="gradient-text">Say</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Feedback from colleagues and stakeholders I&apos;ve had the pleasure of working with
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg relative"
            >
              <div className="absolute -top-4 left-8">
                <div className="w-10 h-10 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center">
                  <Quote className="text-white" size={20} />
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-400 mb-6 mt-4 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <p className="font-semibold">{testimonial.author}</p>
                <p className="text-sky-500 text-sm">{testimonial.company}</p>
                <p className="text-gray-500 text-xs">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
