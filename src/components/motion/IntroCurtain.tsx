"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { ease } from "@/lib/motion";

/**
 * Abertura da home: uma cortina azul com o logo cobre a tela e sobe, revelando o hero.
 * Dura pouco mais de um segundo. Nao aparece para quem pede menos movimento.
 */
export function IntroCurtain() {
  const [done, setDone] = useState(false);
  if (done) return null;
  return (
    <motion.div
      aria-hidden
      className="fixed inset-0 z-[100] grid place-items-center bg-azul text-branco motion-reduce:hidden"
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ duration: 0.95, ease: ease.inOut, delay: 0.7 }}
      onAnimationComplete={() => setDone(true)}
    >
      <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6, ease: ease.out }}>
        <Logo className="w-[min(46vw,15rem)]" />
      </motion.div>
    </motion.div>
  );
}
