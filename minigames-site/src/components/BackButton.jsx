import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function BackButton({ onBack }) {
  const [expanded, setExpanded] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      aria-label="Voltar"
      onClick={(event) => {
        if (
          event.detail !== 0 &&
          window.matchMedia("(hover: none)").matches &&
          !expanded
        ) {
          setExpanded(true);
          return;
        }
        onBack();
      }}
      onHoverStart={() => setExpanded(true)}
      onHoverEnd={() => setExpanded(false)}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) setExpanded(true);
      }}
      onBlur={() => setExpanded(false)}
      initial={false}
      animate={{ width: expanded ? 112 : 44 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
      style={{
        position: "fixed",
        top: "max(16px, env(safe-area-inset-top))",
        left: 16,
        zIndex: 60,
        height: 44,
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.35)",
        borderRadius: 999,
        background: "#080d0e",
        color: "#edf3ef",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          display: "flex",
          width: 42,
          height: 42,
          flexShrink: 0,
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20,
        }}
      >
        ←
      </span>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: expanded ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.2 }}
        style={{ paddingRight: 16, fontSize: 14 }}
      >
        Voltar
      </motion.span>
    </motion.button>
  );
}
