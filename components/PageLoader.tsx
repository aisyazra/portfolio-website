"use client"
import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"

const bars = [0, 1, 2, 3, 4]

export default function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = "hidden"

    const timer = setTimeout(() => {
      setIsLoading(false)
      document.body.style.overflow = "unset"
    }, 2000) // How long the loader shows, in milliseconds

    return () => {
      clearTimeout(timer)
      document.body.style.overflow = "unset"
    }
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center gap-6 overflow-hidden"
        >
          {/* Soft background blobs */}
          <div className="absolute top-1/4 left-1/4 w-56 h-56 rounded-full bg-text-primary/5 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-thirdary/40 blur-3xl" />

          {/* Bouncing bar chart */}
          <div className="relative flex items-end gap-2 h-20">
            {bars.map((i) => (
              <motion.div
                key={i}
                className={`w-4 rounded-full ${i % 2 === 0 ? "bg-text-primary" : "bg-text-secondary"}`}
                initial={{ height: 16 }}
                animate={{ height: [16, 64, 16] }}
                transition={{
                  duration: 1,
                  ease: "easeInOut",
                  repeat: Infinity,
                  delay: i * 0.12,
                }}
              />
            ))}
          </div>

          {/* Greeting */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-2xl md:text-3xl font-black text-text-primary tracking-tighter"
          >
            Hi, I&apos;m Aisya<span className="text-thirdary">.</span>
          </motion.p>

          {/* Bouncing dots */}
          <div className="flex items-center gap-1.5 text-xs font-bold tracking-[0.3em] uppercase text-text-secondary">
            <span>Loading</span>
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                animate={{ y: [0, -4, 0], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
              >
                .
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}