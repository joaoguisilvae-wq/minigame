import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { photos } from "../data/media";
import MonkeySecret from "./MonkeySecret";

const PHOTOS_PER_PAGE = 6;
const monkeyBinary = Array.from(new TextEncoder().encode("Ultima senha: TE AMO!"),
  (byte) => byte.toString(2).padStart(8, "0"),
).join(" ");
const galleryPhotos = [
  ...photos.filter((photo) => !photo.src.endsWith("/foto-05.jpeg")),
  ...photos.filter((photo) => photo.src.endsWith("/foto-05.jpeg")),
];

export default function PhotoSection({ monkeyUnlocked, finalUnlocked, page, setPage, onOpenFinal }) {
  const [direction, setDirection] = useState(1);
  const [secretOpen, setSecretOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const reduceMotion = useReducedMotion();
  const pageCount = Math.ceil(photos.length / PHOTOS_PER_PAGE);
  const currentPhotos = galleryPhotos.slice(
    page * PHOTOS_PER_PAGE,
    (page + 1) * PHOTOS_PER_PAGE,
  );

  function changePage(nextPage) {
    if (nextPage < 0 || nextPage >= pageCount || nextPage === page) return;
    setDirection(nextPage > page ? 1 : -1);
    setPage(nextPage);
  }

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(monkeyBinary);
      setCopyStatus("Mensagem copiada!");
    } catch {
      setCopyStatus("Não foi possível copiar automaticamente. Selecione e copie a mensagem acima.");
    }
  }

  function openSecret() {
    setSecretOpen(true);
    copyMessage();
  }

  return (
    <section
      id="fotos"
      className="scroll-mt-52 border-t border-white/10 py-20 sm:scroll-mt-36 sm:py-24"
      aria-labelledby="photos-title"
    >
      <p className="section-label">02 / Para lembrar</p>
      <h2 id="photos-title" className="section-title">
        Momentos guardados<span className="text-muted">.</span>
      </h2>
      <p className="mt-4 max-w-lg leading-7 text-muted">
        Um lugar para revisitar os moMentos que mErecem ser leMbrados,
        guardados com carinho no álBum.
      </p>
      {photos.length ? (
        <div className="mt-10">
          <div className="overflow-hidden">
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={{
                  enter: (way) => ({
                    opacity: 0,
                    x: reduceMotion ? 0 : way * 30,
                  }),
                  center: { opacity: 1, x: 0 },
                  exit: (way) => ({
                    opacity: 0,
                    x: reduceMotion ? 0 : way * -30,
                  }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: reduceMotion ? 0 : 0.2 }}
                className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5"
              >
                {currentPhotos.map((photo) => (
                  <figure
                    key={photo.src}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-deep-blue/60"
                  >
                    {monkeyUnlocked && photo.src.endsWith("/foto-05.jpeg") ? (
                    <button type="button" onClick={openSecret} aria-label="Descobrir o segredo do macaco" className="block w-full">
                      <img src={photo.src} alt={photo.alt} loading="lazy" className="aspect-[4/3] w-full object-contain" />
                    </button>
                    ) : <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-contain"
                    />}
                    {photo.caption && (
                      <figcaption className="p-4 text-sm text-muted">
                        {photo.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
                {finalUnlocked && currentPhotos.some((photo) => photo.src.endsWith("/foto-05.jpeg")) && (
                  <button
                    type="button"
                    onClick={onOpenFinal}
                    className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-2 rounded-2xl border border-white/15 bg-deep-green/40 px-4 text-center text-paper transition-colors hover:bg-deep-green/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
                  >
                    <span className="text-sm font-medium">Uma nova página</span>
                    <span className="text-xs text-muted">Toque para abrir</span>
                  </button>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          <div
            className="mt-6 flex items-center justify-center gap-5"
            aria-label="Navegação das fotos"
          >
            <button
              type="button"
              onClick={() => changePage(page - 1)}
              disabled={page === 0}
              aria-label="Fotos anteriores"
              className="player-control"
            >
              ◀
            </button>
            <p
              className="min-w-24 text-center text-sm tabular-nums text-muted"
              aria-live="polite"
            >
              {page + 1} / {pageCount}
            </p>
            <button
              type="button"
              onClick={() => changePage(page + 1)}
              disabled={page === pageCount - 1}
              aria-label="Próximas fotos"
              className="player-control"
            >
              ▶
            </button>
          </div>
        </div>
      ) : (
        <div className="empty-state mt-10">
          <span className="text-3xl text-muted" aria-hidden="true">
            ▧
          </span>
          <h3 className="mt-4 text-xl font-medium">
            Um álbum esperando por histórias
          </h3>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
            As fotos terão seu cantinho aqui assim que forem adicionadas.
          </p>
        </div>
      )}
      {secretOpen && <MonkeySecret onClose={() => setSecretOpen(false)} copyStatus={copyStatus} onCopy={copyMessage} binary={monkeyBinary} />}
    </section>
  );
}
