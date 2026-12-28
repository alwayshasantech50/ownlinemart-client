"use client";

import { motion, useReducedMotion } from "motion/react";

import { Bot, Sparkles } from "lucide-react";

const AIBuddyLauncher = ({ onOpen, launcherRef }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      ref={launcherRef}
      type="button"
      aria-label="Open AI Buddy22L chat"
      aria-haspopup="dialog"
      onClick={onOpen}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={reduceMotion ? undefined : { opacity: 0, scale: 0.8 }}
      whileHover={reduceMotion ? undefined : { scale: 1.06 }}
      whileTap={reduceMotion ? undefined : { scale: 0.94 }}
      className="fixed bottom-[calc(1rem_+_env(safe-area-inset-bottom))] right-4 z-[60] flex flex-col items-center gap-2 rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:right-6"
    >
      <motion.span
        animate={
          reduceMotion
            ? { y: 0, rotate: 0 }
            : {
                y: [0, -9, 0, -4, 0],
                rotate: [0, -6, 0, 6, 0],
              }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }
        }
        className="relative flex size-[68px] items-center justify-center rounded-full border-[3px] border-violet-200 bg-linear-to-br from-violet-500 to-violet-800 text-white shadow-[0_0_24px_rgba(124,58,237,0.45)]"
      >
        <Bot size={34} strokeWidth={2} aria-hidden="true" />

        <span className="absolute -right-1 -top-1 flex size-6 items-center justify-center rounded-full border-2 border-white bg-amber-400 text-violet-950">
          <Sparkles size={13} aria-hidden="true" />
        </span>
      </motion.span>

      <span className="rounded-full border border-violet-200 bg-white px-3 py-1 text-xs font-extrabold text-violet-700 shadow-sm">
        AI Buddy22L
      </span>
    </motion.button>
  );
};

export default AIBuddyLauncher;
