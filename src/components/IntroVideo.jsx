import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function IntroVideo({ isVisible, onFinish }) {
  useEffect(() => {
    if (!isVisible) return undefined;
    const timer = setTimeout(() => {
      onFinish();
    }, 5000);
    return () => clearTimeout(timer);
  }, [isVisible, onFinish]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="intro-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 w-full h-[100dvh] bg-black overflow-hidden flex items-center justify-center"
        >
          <video
            src="/videos/intro.mp4"
            autoPlay
            muted
            playsInline
            onEnded={onFinish}
            onError={onFinish}
            className="w-full h-full object-contain md:object-cover"
          />

          <button
            onClick={onFinish}
            className="absolute top-5 right-5 z-10 px-4 py-2 rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-md border border-white/20 text-xs font-bold tracking-wider text-white/90 hover:text-white transition-all cursor-pointer"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
