'use client'

import { useRef, ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'

export default function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionTitle({ eyebrow, title, accent }: { eyebrow: string; title: string; accent: string }) {
  return (
    <div className="text-center mb-16 md:mb-20">
      <Reveal><p className="eyebrow mb-5">{eyebrow}</p></Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-serif text-5xl md:text-7xl font-light text-[#F3EEE3] leading-tight">
          {title} <span className="text-gold-gradient italic">{accent}</span>
        </h2>
      </Reveal>
      <Reveal delay={0.2}><div className="gold-line w-24 mx-auto mt-8" /></Reveal>
    </div>
  )
}
