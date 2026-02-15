"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, MapPin, Linkedin, Github } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "nasarkhans@gmail.com",
    href: "mailto:nasarkhans@gmail.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Available Worldwide",
    href: null,
  },
];

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com/in/nasarkhan",
    color: "hover:bg-blue-600 hover:text-white",
  },
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/nkprodware",
    color: "hover:bg-gray-700 hover:text-white",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="section-padding" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Ready to collaborate? Let&apos;s discuss how I can help bring your
            vision to life
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center"
        >
          {/* Main Email CTA */}
          <motion.a
            href="mailto:nasarkhans@gmail.com"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-sky-500 to-cyan-500 text-white text-lg font-semibold rounded-full hover:shadow-lg hover:shadow-sky-500/25 transition-all mb-12"
          >
            <Mail size={24} />
            nasarkhans@gmail.com
          </motion.a>

          {/* Contact Info Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg"
              >
                <div className="flex items-center justify-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-xl flex items-center justify-center">
                    <info.icon className="text-white" size={24} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm text-gray-500">{info.label}</p>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="font-semibold hover:text-sky-500 transition-colors"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="font-semibold">{info.value}</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Or connect with me on
            </p>
            <div className="flex gap-4 justify-center">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  className={`w-14 h-14 bg-gray-100 dark:bg-gray-800 rounded-xl flex items-center justify-center transition-colors ${social.color}`}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Availability Card */}
          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileHover={{ scale: 1.02 }}
            className="mt-12 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-2xl p-8 text-white max-w-xl mx-auto"
          >
            <h3 className="text-xl font-bold mb-2">Currently Available</h3>
            <p className="opacity-90">
              I&apos;m open to new opportunities, contract work, and interesting
              projects. Let&apos;s create something amazing together!
            </p>
          </motion.div> */}
        </motion.div>
      </div>
    </section>
  );
}
