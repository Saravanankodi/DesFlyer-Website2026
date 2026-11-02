import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const INTRO_DURATION = 3000

const words = ['INNOVATE', 'CREATE', 'EMPOWER']

export default function LoadingScreen({ onComplete }) {
  const [activeWord, setActiveWord] = useState(0)
  const [exiting, setExiting] = useState(false)

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setActiveWord((current) => (current + 1) % words.length)
    }, 950)

    const exitTimer = setTimeout(() => {
      setExiting(true)
    }, INTRO_DURATION - 350)

    const completeTimer = setTimeout(() => {
      onComplete?.()
    }, INTRO_DURATION)

    return () => {
      clearInterval(wordTimer)
      clearTimeout(exitTimer)
      clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.section
          key="desflyer-loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="fixed inset-0 z-[99999] flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#05070b] text-white"
        >
          {/* Existing video containing the circle */}
          <video
            className="absolute inset-0 h-full w-full object-cover"
            src="/videos/c.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />

          {/* Dark overlay without adding another circle */}
          <div className="absolute inset-0 bg-black/45" />

          {/* Centered DESFLYER text */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 1 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.25,
                    delayChildren: 0.3,
                  },
                },
              }}
              className="whitespace-nowrap text-[40px] font-bold tracking-[0.04em] mt-44"
              style={{
                fontFamily: '"Iceberg", sans-serif',
              }}
            >
              {"DESFLYER".split("").map((letter, index) => (
                <motion.span
                  key={index}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 8,
                      filter: "blur(4px)",
                    },
                    visible: {
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                      transition: {
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    },
                  }}
                  style={{ display: "inline-block" }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.h1>

            {/* Animated words below the video circle */}
            <div className="mt-36 flex h-7 items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeWord}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="font-mono text-[10px] font-medium tracking-[0.35em] text-[#8dc5ff] sm:text-sm sm:tracking-[0.5em]"
                >
                  {words[activeWord]}
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Loading progress */}
            {/* <div className="mt-5 h-[2px] w-28 overflow-hidden bg-white/20 sm:w-36">
              <motion.div
                className="h-full origin-left bg-[#3988ff]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: INTRO_DURATION / 1000,
                  ease: 'linear',
                }}
                style={{ width: '100%' }}
              />
            </div> */}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  )
}