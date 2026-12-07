'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const DURATION = 2.2

export default function LoadingScreen() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const t = setTimeout(() => {
      setDone(true)
      document.body.style.overflow = ''
    }, DURATION * 1000 + 100)
    return () => clearTimeout(t)
  }, [])

  if (done) return null

  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-forest-900 flex items-center justify-center pointer-events-none overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: DURATION, times: [0, 0.72, 1], ease: 'easeInOut' }}
    >
      <motion.div
        initial={{ rotate: 0, scale: 0.35, opacity: 1 }}
        animate={{ rotate: [0, 360, 360], scale: [0.35, 1.6, 16], opacity: [1, 1, 0] }}
        transition={{ duration: DURATION, times: [0, 0.7, 1], ease: ['easeInOut', 'easeIn'] }}
      >
        <Image src="/img/logo-emblem.png" alt="Te Pishat" width={120} height={151} priority />
      </motion.div>
    </motion.div>
  )
}
