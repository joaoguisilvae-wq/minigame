import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { photos } from "../data/media";
import useSavedState from "../hooks/useSavedState";

const PHOTOS_PER_PAGE = 6;
const galleryPhotos = [
  ...photos.filter((photo) => !photo.src.endsWith("/foto-05.jpeg")),
  ...photos.filter((photo) => photo.src.endsWith("/foto-05.jpeg")),
];

export default function PhotoSection() {
  const [page, setPage] = useSavedState(
    "photo-page",
    0,
    (value) =>
      Number.isInteger(value) &&
      value >= 0 &&
      value < Math.ceil(photos.length / PHOTOS_PER_PAGE),
  );
  const [direction, setDirection] = useState(1);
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
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-contain"
                    />
                    {photo.caption && (
                      <figcaption className="p-4 text-sm text-muted">
                        {photo.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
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
    </section>
  );
}
