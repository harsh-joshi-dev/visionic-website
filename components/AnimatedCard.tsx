'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface AnimatedCardProps {
  children: ReactNode
  index?: number
  className?: string
  whileHover?: { [key: string]: any }
}

export default function AnimatedCard({ 
  children, 
  index = 0, 
  className = '',
  whileHover 
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={whileHover}
      className={className}
    >
      {children}
    </motion.div>
  )
}

