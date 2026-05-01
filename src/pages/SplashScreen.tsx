import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useUIStore } from '../store/uiStore';

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);
  const { showSplash, setShowSplash } = useUIStore();

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(() => setShowSplash(false), 600);
    }, 2500);
    return () => clearTimeout(timer);
  }, [setShowSplash]);

  if (!showSplash) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] bg-netflix-black flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center"
          >
            <motion.div
              animate={{ opacity: [1, 0.8, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-netflix-red font-bold text-7xl md:text-8xl tracking-tighter">
                DAVIE<span className="text-white">STREAM</span>
              </span>
            </motion.div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 200 }}
              transition={{ delay: 0.3, duration: 1.2, ease: 'easeOut' }}
              className="h-0.5 bg-netflix-red mx-auto mt-6 rounded-full"
            />
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="text-white/40 text-sm mt-4"
            >
              Premium Streaming
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
