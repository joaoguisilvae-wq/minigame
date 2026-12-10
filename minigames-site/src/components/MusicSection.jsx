import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { songs } from "../data/media";
import useSavedState from "../hooks/useSavedState";

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export default function MusicSection() {
  const [index, setIndex] = useSavedState(
    "music-index",
    0,
    (value) => Number.isInteger(value) && value >= 0 && value < songs.length,
  );
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState("");
  const sectionRef = useRef(null);
  const audioRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const lastWheel = useRef(0);
  const touchStart = useRef(null);
  const suppressClickUntil = useRef(0);
  const song = songs[index];

  function selectSong(nextIndex) {
    if (nextIndex < 0 || nextIndex >= songs.length || nextIndex === index)
      return;
    audioRef.current?.pause();
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setError("");
    setIndex(nextIndex);
  }

  useEffect(() => {
    function handleWheel(event) {
      if (
        event.ctrlKey ||
        Math.abs(event.deltaY) < Math.abs(event.deltaX) ||
        event.deltaY === 0 ||
        songs.length < 2
      )
        return;
      const rect = sectionRef.current?.getBoundingClientRect();
      if (
        !rect ||
        rect.top > window.innerHeight * 0.55 ||
        rect.bottom < window.innerHeight * 0.45
      )
        return;
      const direction = event.deltaY > 0 ? 1 : -1;
      if (
        (direction > 0 && index === songs.length - 1) ||
        (direction < 0 && index === 0)
      )
        return;
      event.preventDefault();
      const now = Date.now();
      if (now - lastWheel.current < 500) return;
      lastWheel.current = now;
      selectSong(index + direction);
    }
    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  });

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      setError("");
      await audio.play();
    } catch {
      setError(
        "Não foi possível reproduzir esta música. Confira o arquivo de áudio.",
      );
    }
  }

  return (
    <section
      id="musicas"
      ref={sectionRef}
      className="scroll-mt-52 border-t border-white/10 py-20 sm:scroll-mt-36 sm:py-24"
      aria-labelledby="music-title"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="section-label">01 / Para ouvir</p>
          <h2 id="music-title" className="section-title">
            Nossa trilha sonora<span className="text-muted">.</span>
          </h2>
        </div>
        <p className="max-w-xs text-sm leading-6 text-muted">
          Canções que merecem um lugar especial por aqui.
        </p>
      </div>
      {song ? (
        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-white/10 bg-deep-blue/60 px-4 py-8 sm:px-8 sm:py-10">
          <div
            className="music-carousel mx-auto max-w-xl"
            role="region"
            aria-label="Carrossel de músicas"
            onTouchStart={(event) => {
              const touch = event.changedTouches[0];
              touchStart.current = { x: touch.clientX, y: touch.clientY };
            }}
            onTouchEnd={(event) => {
              if (!touchStart.current) return;
              const touch = event.changedTouches[0];
              const dx = touch.clientX - touchStart.current.x;
              const dy = touch.clientY - touchStart.current.y;
              touchStart.current = null;
              if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
                suppressClickUntil.current = Date.now() + 500;
                selectSong(index + (dx < 0 ? 1 : -1));
              }
            }}
            onTouchCancel={() => {
              touchStart.current = null;
            }}
            onClickCapture={(event) => {
              if (
                event.detail !== 0 &&
                Date.now() < suppressClickUntil.current
              ) {
                event.preventDefault();
                event.stopPropagation();
              }
            }}
          >
            <motion.div
              className="music-carousel-track"
              initial={false}
              animate={{ x: `calc(22.5% - ${index * 59}%)` }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {songs.map((item, songIndex) => (
                <button
                  key={`${item.youtubeId || item.audio}-${songIndex}`}
                  type="button"
                  onClick={() => selectSong(songIndex)}
                  aria-label={`${songIndex === index ? "Selecionada: " : "Selecionar "}${item.title}`}
                  aria-pressed={songIndex === index}
                  tabIndex={Math.abs(songIndex - index) <= 1 ? 0 : -1}
                  className="music-carousel-cover"
                >
                  {item.cover || item.youtubeId ? (
                    <img
                      src={
                        item.cover ||
                        `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`
                      }
                      alt=""
                      draggable="false"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span
                      className="flex h-full items-center justify-center bg-deep-green text-7xl text-muted"
                      aria-hidden="true"
                    >
                      ♫
                    </span>
                  )}
                </button>
              ))}
            </motion.div>
            <div
              className="music-carousel-blur music-carousel-blur-left"
              aria-hidden="true"
            />
            <div
              className="music-carousel-blur music-carousel-blur-right"
              aria-hidden="true"
            />
          </div>
          <div className="mt-6 text-center" aria-live="polite">
            <h3 className="text-2xl font-semibold">{song.title}</h3>
            {song.artist && (
              <p className="mt-1 text-sm text-muted">{song.artist}</p>
            )}
            <p className="mt-2 text-xs tabular-nums text-muted">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(songs.length).padStart(2, "0")}
            </p>
          </div>
          <div className="mt-5 flex items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => selectSong(index - 1)}
              disabled={index === 0}
              aria-label="Música anterior"
              className="player-control"
            >
              ◀
            </button>
            <span className="text-xs text-muted">Músicas</span>
            <button
              type="button"
              onClick={() => selectSong(index + 1)}
              disabled={index === songs.length - 1}
              aria-label="Próxima música"
              className="player-control"
            >
              ▶
            </button>
          </div>
          <div className="mx-auto mt-8 max-w-md">
            <p className="text-center text-sm leading-6 text-muted">
              <span className="sm:hidden">
                Deslize as capas ou use as setas para trocar de música.
              </span>
              <span className="hidden sm:inline">
                Role para explorar as músicas ou use as setas.
              </span>
            </p>
            {song.youtubeId ? (
              <div className="mt-6">
                <iframe
                  key={song.youtubeId}
                  className="aspect-video min-h-[200px] w-full rounded-xl"
                  src={`https://www.youtube.com/embed/${song.youtubeId}`}
                  title={`Vídeo: ${song.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
                <p className="mt-3 text-xs leading-5 text-muted">
                  Use os controles do vídeo para reproduzir e avançar. Se o
                  vídeo não estiver disponível aqui,{" "}
                  <a
                    className="underline hover:text-paper"
                    href={`https://www.youtube.com/watch?v=${song.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    abra no YouTube
                  </a>
                  .
                </p>
              </div>
            ) : (
              <>
                <audio
                  key={index}
                  ref={audioRef}
                  src={song.audio}
                  preload="metadata"
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onTimeUpdate={(event) =>
                    setCurrentTime(event.currentTarget.currentTime)
                  }
                  onLoadedMetadata={(event) =>
                    setDuration(event.currentTarget.duration)
                  }
                  onDurationChange={(event) =>
                    setDuration(event.currentTarget.duration)
                  }
                  onError={() =>
                    setError(
                      "Não foi possível carregar esta música. Confira o arquivo de áudio.",
                    )
                  }
                />
                <div className="mt-8 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={togglePlayback}
                    aria-label={playing ? "Pausar" : "Reproduzir"}
                    className="flex h-14 w-14 items-center justify-center rounded-full bg-paper text-xl text-night hover:bg-white"
                  >
                    {playing ? "Ⅱ" : "▶"}
                  </button>
                </div>
                <div className="mt-6">
                  <label htmlFor="music-progress" className="sr-only">
                    Posição da música
                  </label>
                  <input
                    id="music-progress"
                    type="range"
                    min="0"
                    max={Number.isFinite(duration) ? duration : 0}
                    step="0.1"
                    value={Math.min(
                      currentTime,
                      Number.isFinite(duration) ? duration : 0,
                    )}
                    disabled={!duration}
                    onChange={(event) => {
                      const time = Number(event.target.value);
                      audioRef.current.currentTime = time;
                      setCurrentTime(time);
                    }}
                    className="w-full accent-paper"
                  />
                  <div className="mt-1 flex justify-between text-xs tabular-nums text-muted">
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                  </div>
                </div>
                {error && (
                  <p role="status" className="mt-4 text-sm text-paper">
                    {error}
                  </p>
                )}
              </>
            )}
          </div>
        </div>
      ) : (
        <div className="empty-state mt-10">
          <span className="text-3xl text-muted" aria-hidden="true">
            ♫
          </span>
          <h3 className="mt-4 text-xl font-medium">
            A primeira música ainda vai chegar
          </h3>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
            Quando nossas canções estiverem aqui, você poderá ouvir e explorar
            cada uma delas.
          </p>
        </div>
      )}
    </section>
  );
}
