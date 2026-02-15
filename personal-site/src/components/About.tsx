"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="section-padding bg-gray-50 dark:bg-gray-900/50"
      ref={ref}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A passionate technologist dedicated to crafting exceptional digital
            experiences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <span className="p-2 bg-sky-100 dark:bg-sky-900 rounded-lg">
                <Award className="text-sky-500" size={24} />
              </span>
              Professional Summary
            </h3>
            <div className="space-y-4 text-gray-600 dark:text-gray-400 leading-relaxed">
              <p>
                <strong className="text-sky-500">
                  Senior Front-End Developer and Tech Lead
                </strong>{" "}
                with over a decade of progressive experience across the complete
                software development lifecycle. I specialize in architecting and
                developing scalable, accessible, and high-performance web
                applications using
                <strong className="text-sky-500">
                  {" "}
                  React.js, Next.js, TypeScript
                </strong>
                , and modern front-end technologies.
              </p>
              <p>
                Throughout my career, I&apos;ve had the privilege of
                contributing to major organizations including
                <strong className="text-sky-500">
                  {" "}
                  Charles Schwab, CBC/Radio-Canada, Verizon, and Equitable Life
                  Canada
                </strong>
                . I&apos;m passionate about leading teams, mentoring developers,
                and championing best practices in accessibility (WCAG),
                performance optimization, and CI/CD workflows.
              </p>
              <p>
                My approach combines technical excellence with strong
                communication skills, enabling me to effectively translate
                business requirements into elegant, maintainable solutions. I
                stay current with industry trends and am particularly focused on
                leveraging AI tools to enhance development productivity.
              </p>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <span className="p-2 bg-cyan-100 dark:bg-cyan-900 rounded-lg">
                  <GraduationCap className="text-cyan-500" size={24} />
                </span>
                Education
              </h3>
              <div className="space-y-6">
                <div className="border-l-4 border-sky-500 pl-4">
                  <h4 className="font-bold text-lg">
                    Master&apos;s in Computer & Information Systems Security
                  </h4>
                  <p className="text-sky-500">University of the Cumberlands</p>
                  <p className="text-gray-500 text-sm">Kentucky, USA • 2018</p>
                </div>
                <div className="border-l-4 border-cyan-500 pl-4">
                  <h4 className="font-bold text-lg">
                    Master of Business Administration (MBA)
                  </h4>
                  <p className="text-cyan-500">Anglia Ruskin University</p>
                  <p className="text-gray-500 text-sm">
                    Business Management & International Law
                  </p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h4 className="font-bold text-lg">
                    Bachelor&apos;s in Electronics & Communications
                  </h4>
                  <p className="text-purple-500">
                    Jawaharlal Nehru Technological University
                  </p>
                  <p className="text-gray-500 text-sm">
                    Hyderabad, India • 2012
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-sky-500 to-cyan-500 rounded-2xl p-6 text-white text-center"
              >
                <p className="text-4xl font-bold">10+</p>
                <p className="text-sm opacity-90">Years Experience</p>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white text-center"
              >
                <p className="text-4xl font-bold">3</p>
                <p className="text-sm opacity-90">Advanced Degrees</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
