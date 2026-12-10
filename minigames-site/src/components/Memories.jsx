import { createPortal } from "react-dom";
import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import BackButton from "./BackButton";
import useSavedState from "../hooks/useSavedState";

// Textos provisórios e arquivos das fotos de cada lembrança.
const moments = [
  {
    photo: "WhatsApp Image 2026-12-10 at 17.52.52 (5).jpeg",
    alt: "Selfie de uma pessoa de óculos em uma sala",
    text: "24 de fevereiro - A primeira e uma das minhas preferidas fotos de ti, provavelmente uma das fotos que mais visitei e sempre fico me relembrando de como era tudo mais simples mas ao mesmo tempo tão incerto nessa época.",
  },
  {
    photo: "WhatsApp Image 2026-12-10 at 17.52.52 (4).jpeg",
    alt: "Duas pessoas sentadas juntas para uma selfie",
    text: "8 de maio - Essa sempre passa despercebida, mas olhando agora me traz uma nostalgia, 2 meses que estavamos 'juntos' comparado a agora parece tão pouco.",
  },
  {
    photo: "WhatsApp Image 2026-12-10 at 17.52.52 (3).jpeg",
    alt: "Grupo de amigos reunido em uma comemoração",
    text: "9 de Junho - Nossos amigos ai☝🏿, todo mundo mudou mt de lá pra cá, mas o importante é que ainda estamos juntos e que td mundo ficou bem e, principalmente, passou de ano.",
  },
  {
    photo: "WhatsApp Image 2026-12-10 at 17.52.52 (2).jpeg",
    alt: "Mãos segurando doces embrulhados",
    text: "1 de setembro - Um dos momentos que mais sinto falta, devo ter passado mais tempo nessa fila doq na do pq. residencial ksksksk, hj em dia eu fico triste por nn ter te acompanhado no onibus todas os dias, mas eu sei q na época era oque eu pensava ser o melhor.",
  },
  {
    photo: "WhatsApp Image 2026-12-10 at 17.52.52 (1).jpeg",
    alt: "Pessoa de vestido entre plantas",
    text: "24 de outubro - Vc toda feliz falando com o Mario❤️, amo esse teu vestido ksksmkk fica td bunita vc. Exatos 9 meses dps da primeira foto, tenho certeza q eu nem esperava td isso, agr sinto a sua falta 24/7 e fico triste pensando em nós.",
  },
  {
    photo: "WhatsApp Image 2026-12-10 at 17.52.52.jpeg",
    alt: "Duas pessoas juntas em frente a uma árvore de Natal",
    text: "17 de dezembro - A minha foto favorita, nn por ser a que estamos mais bonitos ksksksks but por me causar um sentimento inexplicável, e sempre me lembra do quanto eu te amo.",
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

export default function Memories({ onBack, setViewedMemories }) {
  const [index, setIndex] = useSavedState(
    "memories-index",
    0,
    (value) => Number.isInteger(value) && value >= 0 && value < moments.length,
  );
  const reduceMotion = useReducedMotion();
  const moment = moments[index];

  useEffect(() => {
    setViewedMemories((previous) => {
      if (previous[index]) return previous;
      const next = [...previous];
      next[index] = true;
      return next;
    });
  }, [index, setViewedMemories]);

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
                  src={`${import.meta.env.BASE_URL}Lembranças/${moment.photo}`}
                  alt={moment.alt}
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
