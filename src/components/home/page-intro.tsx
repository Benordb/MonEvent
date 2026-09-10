"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "./logo";

const easeCurve = [0.16, 1, 0.3, 1] as const;

export function PageIntro() {
  const reduceMotion = useReducedMotion();
  const [show, setShow] = useState(true);

  useEffect(() => {
    if (reduceMotion) return;
    const timeout = setTimeout(() => setShow(false), 900);
    return () => clearTimeout(timeout);
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-dark-surface"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.7, ease: easeCurve },
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: easeCurve }}
          >
            <Logo inverted />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
