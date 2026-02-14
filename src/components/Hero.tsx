'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowDown, MapPin, Mail, Linkedin, Github } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 animated-gradient opacity-10" />
      
      {/* Floating shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-sky-500/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-sky-500 font-semibold mb-4"
            >
              Hello, I&apos;m
            </motion.p>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6"
            >
              Nasar <span className="gradient-text">Khan</span>
            </motion.h1>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl text-gray-600 dark:text-gray-400 mb-6"
            >
              Senior Front-End Developer & Tech Lead
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-xl"
            >
              Results-driven software engineer with <span className="text-sky-500 font-semibold">10+ years</span> of experience 
              building scalable web applications. Specializing in React, Next.js, and modern front-end architecture 
              for enterprise organizations across fintech, media, and government sectors.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8"
            >
              <a
                href="#contact"
                className="px-8 py-3 bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-sky-500/25 transition-all duration-300 hover:scale-105"
              >
                Get in Touch
              </a>
              <a
                href="#resume"
                className="px-8 py-3 border-2 border-sky-500 text-sky-500 font-semibold rounded-full hover:bg-sky-500 hover:text-white transition-all duration-300"
              >
                View Resume
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex items-center gap-6 justify-center lg:justify-start text-gray-600 dark:text-gray-400"
            >
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-sky-500" />
                <span>Available Worldwide</span>
              </div>
              <a href="mailto:nasarkhans@gmail.com" className="flex items-center gap-2 hover:text-sky-500 transition-colors">
                <Mail size={18} />
                <span>nasarkhans@gmail.com</span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex gap-4 mt-6 justify-center lg:justify-start"
            >
              <a
                href="https://linkedin.com/in/nasarkhan"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-sky-500 hover:text-white transition-all duration-300"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://github.com/nasarkhan"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-gray-100 dark:bg-gray-800 rounded-full hover:bg-gray-800 dark:hover:bg-white dark:hover:text-gray-900 hover:text-white transition-all duration-300"
              >
                <Github size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center"
          >
            <div className="relative w-80 h-80 md:w-96 md:h-96">
              {/* Gradient ring */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 p-1">
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 p-2">
                  <div className="relative w-full h-full rounded-full overflow-hidden">
                    <Image
                      src="/profile.jpg"
                      alt="Nasar Khan"
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>
              
              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -right-4 top-10 bg-white dark:bg-gray-800 shadow-lg rounded-lg px-4 py-2"
              >
                <span className="text-2xl font-bold text-sky-500">10+</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">Years Exp</p>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
                className="absolute -left-4 bottom-20 bg-white dark:bg-gray-800 shadow-lg rounded-lg px-4 py-2"
              >
                <span className="text-2xl font-bold text-cyan-500">50+</span>
                <p className="text-sm text-gray-600 dark:text-gray-400">Projects</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center text-gray-400"
          >
            <span className="text-sm mb-2">Scroll Down</span>
            <ArrowDown size={20} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
