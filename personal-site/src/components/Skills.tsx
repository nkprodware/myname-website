'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const skillCategories = [
  {
    title: "Frontend Frameworks",
    skills: ["React.js", "Next.js", "Vue.js", "Redux", "Redux-Saga", "TypeScript"],
  },
  {
    title: "Core Technologies",
    skills: ["JavaScript (ES6+)", "HTML5", "CSS3", "SCSS/SASS", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "UI Libraries & Tools",
    skills: ["shadcn/ui", "Material UI", "React-strap", "Framer Motion", "Styled Components"],
  },
  {
    title: "Testing & Quality",
    skills: ["Jest", "Cypress", "Karma", "Jasmine", "React Testing Library", "RSPEC"],
  },
  {
    title: "Backend & APIs",
    skills: ["Node.js", "Ruby on Rails", "REST APIs", "GraphQL", "Axios", "MongoDB"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["Azure DevOps", "AWS (ECS, S3)", "Vercel", "CI/CD Pipelines", "Docker", "Jenkins"],
  },
  {
    title: "Development Practices",
    skills: ["Agile/Scrum", "Git", "Code Review", "TDD", "Accessibility (WCAG)", "SEO"],
  },
  {
    title: "Tools & Platforms",
    skills: ["VS Code", "Webpack", "Vite", "npm/pnpm", "Figma", "Jira"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A comprehensive toolkit built over 10+ years of hands-on development experience
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-lg font-bold mb-4 text-sky-500">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, i) => (
                  <motion.span
                    key={i}
                    whileHover={{ scale: 1.1 }}
                    className="skill-badge cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Expertise Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-2xl p-8 text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-4">Core Expertise</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["React.js", "Next.js", "TypeScript", "Redux", "Tailwind CSS", "Jest", "Accessibility", "CI/CD"].map((skill, i) => (
              <span
                key={i}
                className="px-6 py-2 bg-white/20 rounded-full font-semibold backdrop-blur-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
