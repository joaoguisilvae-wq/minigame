import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { photos } from "../data/media";
import BackButton from "./BackButton";
import useSavedState from "../hooks/useSavedState";

// Textos provisórios: altere as frases ou os índices para contar outra história.
const moments = [
  {
    photo: 7,
    text: "Alguns momentos fazem a gente querer guardar o tempo em um lugar seguro.",
  },
  {
    photo: 24,
    text: "Um sorriso, uma fotografia e mais uma lembrança para levar com a gente.",
  },
  {
    photo: 27,
    text: "Entre desenhos, conversas e detalhes, construímos um pedacinho da nossa história.",
  },
  {
    photo: 12,
    text: "Até os momentos mais simples ganham um significado especial.",
  },
  {
    photo: 9,
    text: "Algumas lembranças ficam marcadas nos pequenos detalhes.",
  },
  {
    photo: 21,
    text: "E ainda há tantas páginas esperando para serem preenchidas.",
  },
];

// Distribua as 17 letras embaralhadas entre as seis lembranças.
const letters = "OCASADGOMBAECALEO".split("");
const positions = [
  [
    [7, 13],
    [91, 42],
    [18, 91],
  ],
  [
    [89, 11],
    [6, 48],
    [80, 90],
  ],
  [
    [24, 7],
    [93, 61],
    [8, 82],
  ],
  [
    [73, 9],
    [5, 35],
    [91, 87],
  ],
  [
    [11, 18],
    [92, 55],
    [35, 94],
  ],
  [
    [88, 21],
    [7, 70],
  ],
];

export default function Memories({ onBack }) {
  const [index, setIndex] = useSavedState(
    "memories-index",
    0,
    (value) => Number.isInteger(value) && value >= 0 && value < moments.length,
  );
  const reduceMotion = useReducedMotion();
  const moment = moments[index];
  const photo = photos[moment.photo];

  return (
    <main
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-6 py-20"
      style={{ background: moment.background || "transparent" }}
    >
      {createPortal(
        <div
          aria-hidden="true"
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 50,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          {letters.slice(index * 3, index * 3 + 3).map((letter, position) => (
            <span
              key={`${index}-${position}`}
              style={{
                position: "fixed",
                left: `${positions[index][position][0]}vw`,
                top: `${positions[index][position][1]}svh`,
                fontSize: "1.1rem",
                color: moment.letterColor || "#edf3ef",
                opacity: 0.1,
                textShadow: "0 1px 4px #000",
              }}
            >
              {letter}
            </span>
          ))}
        </div>,
        document.body,
      )}
      <BackButton onBack={onBack} />
      <div className="relative z-10 w-full max-w-md text-center">
        <p className="section-label">Um pedacinho de nós</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          Lembranças<span className="text-muted">.</span>
        </h1>
        <div className="mt-7 overflow-hidden rounded-3xl border border-white/10 bg-deep-blue/60 p-4 sm:p-6">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, x: reduceMotion ? 0 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : -20 }}
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
            >
              <button
                type="button"
                onClick={() => setIndex((index + 1) % moments.length)}
                aria-label="Avançar para a próxima lembrança"
                className="block w-full overflow-hidden rounded-2xl bg-night/60"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="aspect-[4/3] w-full object-contain"
                />
              </button>
              <p className="min-h-20 px-2 pt-6 text-base leading-7 text-paper">
                {moment.text}
              </p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-4 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() =>
                setIndex((index - 1 + moments.length) % moments.length)
              }
              aria-label="Lembrança anterior"
              className="player-control"
            >
              ◀
            </button>
            <span
              aria-live="polite"
              className="text-sm tabular-nums text-muted"
            >
              {index + 1} / {moments.length}
            </span>
            <button
              type="button"
              onClick={() => setIndex((index + 1) % moments.length)}
              aria-label="Próxima lembrança"
              className="player-control"
            >
              ▶
            </button>
          </div>
          <p className="mt-4 text-xs text-muted">
            Toque na foto ou nas setas para continuar.
          </p>
        </div>
      </div>
    </main>
  );
}
