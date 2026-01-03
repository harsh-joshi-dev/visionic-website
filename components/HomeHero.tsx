'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Zap, Rocket } from 'lucide-react'
import Button from './Button'

export default function HomeHero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary via-blue-600 to-accent">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <motion.div
          className="absolute top-20 left-20 w-72 h-72 bg-primary/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-accent/30 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-32 pb-20">
        <div className="text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
            className="mb-8"
          >
            <span className="inline-flex items-center gap-2 px-6 py-3 glass rounded-full text-sm font-semibold text-white shadow-lg backdrop-blur-md">
              <Sparkles className="h-5 w-5 text-yellow-300 animate-pulse" />
              <span>Enterprise-Grade Solutions</span>
              <Zap className="h-5 w-5 text-yellow-300" />
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, type: "spring" }}
            className="text-5xl md:text-6xl lg:text-7xl font-heading font-extrabold mb-8 leading-[1.1] text-white"
          >
            Transform Your Business
            <br />
            <span className="bg-gradient-to-r from-yellow-200 via-white to-accent-light bg-clip-text text-transparent animate-pulse">
              With Innovation
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-2xl md:text-3xl font-semibold mb-6 text-blue-100"
          >
            Vision. Innovation. Reality.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-lg md:text-xl text-blue-50 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            We deliver <span className="font-semibold text-white">scalable, secure, and future-ready</span> technology solutions that transform businesses and drive exponential growth.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button 
              href="/contact" 
              variant="secondary" 
              className="group relative overflow-hidden bg-gradient-to-r from-accent to-accent-light text-white px-8 py-4 text-lg font-bold rounded-2xl shadow-2xl hover:shadow-glow-lg transform hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                Get Started
                <Rocket className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            </Button>
            
            <Button 
              href="/services" 
              variant="outline" 
              className="glass border-2 border-white/30 text-white px-8 py-4 text-lg font-semibold rounded-2xl hover:bg-white/20 backdrop-blur-md transform hover:scale-105 transition-all duration-300"
            >
              Explore Services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          {/* Stats or Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            {[
              { number: '500+', label: 'Projects' },
              { number: '98%', label: 'Satisfaction' },
              { number: '24/7', label: 'Support' },
            ].map((stat, index) => (
              <div key={index} className="glass rounded-2xl p-4 backdrop-blur-md">
                <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-sm text-blue-100">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

