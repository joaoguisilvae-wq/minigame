import MusicSection from "./MusicSection";
import PhotoSection from "./PhotoSection";
import DrawingSection from "./DrawingSection";

export default function Body() {
  return (
    <main id="inicio">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-52 sm:px-8 sm:pt-48">
        <div className="max-w-3xl pb-20 sm:pb-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">
            Um espaço para guardar momentos
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight min-[390px]:text-5xl sm:text-7xl">
            Um cantinho para{" "}
            <span className="text-muted">sentir, lembrar e criar.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg">
            Entre sem pressa. Há músicas para ouvir, memórias para revisitar e
            espaço para imaginar.
          </p>
          <a
            href="#musicas"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/20 px-5 py-3 text-sm hover:bg-white/10"
          >
            Explorar o cantinho <span aria-hidden="true">↓</span>
          </a>
        </div>
        <MusicSection />
        <PhotoSection />
        <DrawingSection />
      </div>
    </main>
  );
}
