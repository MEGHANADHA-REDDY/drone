'use client'

import { motion } from 'framer-motion'

export default function Navbar() {
  return (
    <motion.nav
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      className="fixed top-4 left-4 right-4 z-50 backdrop-blur-xl border border-text/10 rounded-2xl"
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-white">
            Reezathan
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-white hover:text-white/80 transition-colors">HOME</a>
            <a href="#about" className="text-white hover:text-white/80 transition-colors">ABOUT</a>
            <a href="#team" className="text-white hover:text-white/80 transition-colors">TEAM</a>
            <a href="#products" className="text-white hover:text-white/80 transition-colors">PRODUCTS</a>
            <a href="#join" className="text-white hover:text-white/80 transition-colors">JOIN US</a>
            <a href="#contact" className="text-white hover:text-white/80 transition-colors">CONTACT</a>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

