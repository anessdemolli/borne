'use client'

import { ReactNode, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX } from 'react-icons/fi'

type Props = { open: boolean; onClose: () => void; label: string; children: ReactNode }

/** Full-screen panel used for the menu and the reservation form. */
export default function Overlay({ open, onClose, label, children }: Props) {
  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[2000] bg-forest-900"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          role="dialog"
          aria-modal="true"
          aria-label={label}
        >
          <button
            onClick={onClose}
            className="fixed top-5 right-5 md:top-8 md:right-8 z-10 w-12 h-12 rounded-full border border-gold/40 text-gold bg-forest-900 flex items-center justify-center hover:bg-gold hover:text-forest-900 transition-colors"
            aria-label="Mbyll"
          >
            <FiX size={20} />
          </button>
          <div className="h-full overflow-y-auto overscroll-contain" data-lenis-prevent>
            <motion.div
              className="max-w-3xl mx-auto px-5 md:px-8 py-20 md:py-24"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
