"use client";

import { motion } from "framer-motion";
import { Heart, ArrowUp, Linkedin, Github, Mail } from "lucide-react";

const footerLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Achievements", href: "#achievements" },
  { name: "Skills", href: "#skills" },
  { name: "Resume", href: "#resume" },
  { name: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/nasarkhan",
    label: "LinkedIn",
  },
  { icon: Github, href: "https://github.com/nasarkhan", label: "GitHub" },
  { icon: Mail, href: "mailto:nasarkhans@gmail.com", label: "Email" },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gray-900 text-white py-16 relative">
      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.9 }}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-sky-500/25"
      >
        <ArrowUp size={24} />
      </motion.button>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <a
              href="#"
              className="text-3xl font-bold gradient-text inline-block mb-4"
            >
              NK
            </a>
            <p className="text-gray-400 mb-6">
              Senior Front-End Developer & Tech Lead with 10+ years of
              experience building scalable web applications for enterprise
              organizations.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-sky-500 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {footerLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-sky-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get In Touch</h3>
            <ul className="space-y-3 text-gray-400">
              <li>
                <a
                  href="mailto:nasarkhans@gmail.com"
                  className="hover:text-sky-400 transition-colors"
                >
                  nasarkhans@gmail.com
                </a>
              </li>
              <li>Available Worldwide</li>
              <li>Open to Remote & On-site</li>
            </ul>
            <div className="mt-6">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                Available for new projects
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm flex items-center gap-1">
            © {new Date().getFullYear()} Nasar Khan.
          </p>
          <p className="text-gray-500 text-sm">
            Designed & Developed by Nasar Khan
          </p>
        </div>
      </div>
    </footer>
  );
}
