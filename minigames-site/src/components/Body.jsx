import MusicSection from "./MusicSection";
import PhotoSection from "./PhotoSection";
import DrawingSection from "./DrawingSection";

export default function Body({ monkeyUnlocked, finalUnlocked, photoPage, setPhotoPage, onOpenFinal }) {
  return (
    <main id="inicio">
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-52 sm:px-8 sm:pt-48">
        <div className="max-w-3xl pb-20 sm:pb-28">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">
            Um espaço que guarda momentos
          </p>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight min-[390px]:text-5xl sm:text-7xl">
            Não é muito,{" "}
            <span className="text-muted">mas espero que goste.</span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted sm:text-lg">
            Dê plaY nas músicas, encOntre memórias e deixe a imaginação flUir.
          </p>
        </div>
        <MusicSection />
        <PhotoSection monkeyUnlocked={monkeyUnlocked} finalUnlocked={finalUnlocked} page={photoPage} setPage={setPhotoPage} onOpenFinal={onOpenFinal} />
        <DrawingSection />
      </div>
    </main>
  );
}
