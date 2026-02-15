'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, Calendar, ChevronRight } from 'lucide-react';

const experiences = [
  {
    company: "Charles Schwab",
    role: "Senior Front-End Developer",
    period: "July 2024 – Present",
    location: "IT Resources",
    highlights: [
      "Lead front-end development using Next.js, React.js, and TypeScript for enterprise financial applications",
      "Designed and implemented CRE (Component Render Engine) for dynamic, modular UI rendering",
      "Built custom Vercel deployment tools and aliasing systems for multi-environment workflows",
      "Ensured WCAG accessibility compliance and implemented comprehensive Jest unit testing",
      "Mentored team members and enforced best practices in performance and maintainability",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Jest", "Vercel"],
  },
  {
    company: "Equitable Life Canada",
    role: "Front-End Lead Developer",
    period: "July 2023 – July 2024",
    location: "HCL Tech, Toronto, ON",
    highlights: [
      "Served as subject matter expert in React.js, Next.js, and TypeScript",
      "Led development team and conducted code reviews ensuring code quality",
      "Implemented Next.js SSG/SSR for SEO optimization and performance",
      "Configured Azure DevOps YAML pipelines for automated deployments",
      "Utilized i18n for French/English internationalization support",
    ],
    technologies: ["Next.js", "React", "TypeScript", "SCSS", "Formik", "Azure DevOps", "AWS"],
  },
  {
    company: "CBC Radio-Canada",
    role: "Sr. Software Developer & Lead Developer",
    period: "June 2020 – July 2023",
    location: "Toronto, ON",
    highlights: [
      "Managed end-to-end OTT harmonization and CMS implementation projects",
      "Built Progressive Web App (PWA) with service workers and offline capabilities",
      "Achieved 80% code coverage with Jest and Karma unit testing",
      "Implemented Cypress end-to-end regression testing",
      "Created reusable component libraries across multiple channels",
    ],
    technologies: ["React", "Redux", "TypeScript", "Next.js", "GraphQL", "Jest", "Cypress", "Azure DevOps"],
  },
  {
    company: "Verizon",
    role: "Software Developer",
    period: "July 2019 – June 2020",
    location: "Piscataway, NJ",
    highlights: [
      "Developed features using React JS, Redux, and Redux-Saga architecture",
      "Built centralized Redux data stores for multi-page applications",
      "Implemented ETL automation and data quality monitoring",
      "Created reusable component libraries for cross-channel consistency",
    ],
    technologies: ["React", "Redux", "Redux-Saga", "Node.js", "SASS", "Bootstrap"],
  },
  {
    company: "CWDS (Child Welfare Digital Services)",
    role: "Software Developer",
    period: "Nov 2017 – July 2019",
    location: "Cambria Solutions, Sacramento, CA",
    highlights: [
      "Developed MERN stack applications for government child welfare services",
      "Built responsive forms and data tables with React and Ruby on Rails",
      "Implemented React-Router and Redux architecture for SPA development",
      "Created Jenkins CI/CD pipelines for automated testing and deployment",
    ],
    technologies: ["React", "Redux", "Ruby on Rails", "Node.js", "REST API", "Jenkins"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A journey through leading organizations, building impactful digital solutions
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 via-cyan-500 to-purple-500" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-12 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-sky-500 rounded-full border-4 border-white dark:border-gray-900 z-10" />

              {/* Content */}
              <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12 md:text-right'} pl-8 md:pl-0`}>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className={`flex items-center gap-3 mb-3 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
                    <span className="p-2 bg-sky-100 dark:bg-sky-900 rounded-lg">
                      <Building2 className="text-sky-500" size={20} />
                    </span>
                    <h3 className="text-xl font-bold text-sky-500">{exp.company}</h3>
                  </div>
                  
                  <h4 className="text-lg font-semibold mb-2">{exp.role}</h4>
                  
                  <div className={`flex items-center gap-4 text-sm text-gray-500 mb-4 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {exp.period}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-500 mb-4">{exp.location}</p>

                  <ul className={`space-y-2 mb-4 ${index % 2 === 0 ? '' : 'md:text-left'}`}>
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <ChevronRight size={16} className="text-sky-500 mt-0.5 flex-shrink-0" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? '' : 'md:justify-end'}`}>
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-xs font-medium text-gray-600 dark:text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Spacer for alternating layout */}
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
