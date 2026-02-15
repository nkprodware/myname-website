"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { TrendingUp, Users, Code, Award, Zap, Globe } from "lucide-react";

const achievements = [
  {
    icon: TrendingUp,
    number: "10+",
    label: "Years of Experience",
    description:
      "Progressive growth in front-end development and technical leadership",
    color: "from-sky-500 to-cyan-500",
  },
  {
    icon: Users,
    number: "50+",
    label: "Projects Delivered",
    description:
      "Enterprise applications for fintech, media, and government sectors",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Code,
    number: "80%",
    label: "Code Coverage",
    description: "Maintained high test coverage with Jest, Karma, and Cypress",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Award,
    number: "3",
    label: "Advanced Degrees",
    description:
      "MS in Cybersecurity, MBA, and BS in Electronics & Communications",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Zap,
    number: "100%",
    label: "WCAG Compliance",
    description:
      "Ensured accessibility standards across all enterprise applications",
    color: "from-yellow-500 to-amber-500",
  },
  {
    icon: Globe,
    number: "5+",
    label: "Fortune 500 Clients",
    description:
      "Delivered solutions for Charles Schwab, Verizon, CBC, and more",
    color: "from-indigo-500 to-blue-500",
  },
];

const clients = [
  { name: "Charles Schwab", sector: "Financial Services" },
  { name: "Verizon", sector: "Telecommunications" },
  { name: "CBC Radio-Canada", sector: "Media & Broadcasting" },
  { name: "Equitable Life Canada", sector: "Insurance" },
  { name: "CWDS California", sector: "Government" },
  { name: "Principal Financial", sector: "Financial Services" },
  { name: "Ahold Delhaize", sector: "Retail" },
  { name: "GE Capital", sector: "Financial Services" },
];

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="achievements"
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
            Key <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Numbers that reflect my commitment to excellence and continuous
            growth
          </p>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {achievements.map((achievement, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all"
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-r ${achievement.color} flex items-center justify-center mb-4`}
              >
                <achievement.icon className="text-white" size={28} />
              </div>
              <h3
                className={`text-4xl font-bold bg-gradient-to-r ${achievement.color} bg-clip-text text-transparent mb-2`}
              >
                {achievement.number}
              </h3>
              <h4 className="text-lg font-semibold mb-2">
                {achievement.label}
              </h4>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {achievement.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Clients Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center"
        >
          <h3 className="text-2xl font-bold mb-8">
            Organizations & <span className="gradient-text">Clients</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md hover:shadow-lg transition-all text-center"
              >
                <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">
                  {client.name}
                </h4>
                <p className="text-xs text-sky-500">{client.sector}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
