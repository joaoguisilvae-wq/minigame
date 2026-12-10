import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function PreviewCard() {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="mt-12 rounded-3xl border border-white/10 bg-deep-blue p-6 sm:p-8"
      aria-labelledby="preview-title"
    >
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
            Uma pequena surpresa
          </p>
          <h2 id="preview-title" className="mt-3 text-2xl font-medium">
            Um começo especial
          </h2>
          <p className="mt-2 max-w-md leading-7 text-muted">
            Um primeiro movimento para este cantinho ganhar vida.
          </p>
        </div>
        <motion.button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-controls="preview-message"
          whileHover={reduceMotion ? undefined : { scale: 1.04 }}
          whileTap={reduceMotion ? undefined : { scale: 0.97 }}
          className="shrink-0 rounded-full border border-white/20 bg-deep-green px-5 py-3 text-sm font-semibold text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          {isOpen ? "Fechar surpresa" : "Abrir surpresa"}
        </motion.button>
      </div>
      <motion.div
        id="preview-message"
        initial={false}
        animate={{ opacity: isOpen ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.3 }}
        hidden={!isOpen}
        className="mt-6 rounded-2xl bg-deep-green p-5 text-sm leading-6 text-paper"
      >
        Os melhores momentos começam com um convite para brincar. ✨
      </motion.div>
    </section>
  );
}
