'use client'

import { motion } from 'framer-motion'

interface HeroSectionProps {
  isVisible: boolean
}

export default function HeroSection({ isVisible }: HeroSectionProps) {
  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ 
        x: isVisible ? 0 : '100%',
        opacity: isVisible ? 1 : 0
      }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      className="absolute inset-0 z-40 flex items-center"
    >
      <div className="container mx-auto px-6 w-full">
        <div className="flex items-center justify-between gap-12">
          {/* Left side - Hero content */}
          <div className="flex-1 max-w-2xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-6xl md:text-8xl font-bold mb-6 text-white"
          >
            Next-Gen Drone Technology
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-xl md:text-2xl text-white/90 mb-8"
          >
            Experience the future of aerial innovation with cutting-edge drone technology
            designed for professionals and enthusiasts alike.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 20 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex gap-4"
          >
            <button className="px-8 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Explore Products
            </button>
            <button className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors">
              Learn More
            </button>
          </motion.div>
          </div>
          
          {/* Right side - Reserved for drone (drone is rendered in Canvas) */}
          <div className="flex-1 flex items-center justify-center min-h-[600px]">
            {/* Drone will be positioned here via 3D scene */}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

