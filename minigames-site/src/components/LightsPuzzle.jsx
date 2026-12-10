import BackButton from "./BackButton";
import useSavedState from "../hooks/useSavedState";

const SIZE = 4;
const emptyBoard = () => Array(SIZE * SIZE).fill(false);

export default function LightsPuzzle({ onBack, updateBoard }) {
  const [lights, setLights] = useSavedState(
    "lights",
    emptyBoard,
    (value) =>
      Array.isArray(value) &&
      value.length === SIZE * SIZE &&
      value.every((light) => typeof light === "boolean"),
  );
  const won = lights.every(Boolean);

  function press(index) {
    if (!won) setLights((previous) => updateBoard(previous, index, SIZE));
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-28">
      <BackButton onBack={onBack} />
      <div className="w-full max-w-md text-center">
        <p className="section-label">Um pequeno desafio</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          Acenda todas as luzes<span className="text-muted">.</span>
        </h1>
        <p className="mt-4 text-sm leading-6 text-muted">
          Toque em um botão para acender ou apagar as luzes ao redor.
        </p>
        <div
          role="group"
          aria-label="Tabuleiro de luzes"
          className="mt-10 grid grid-cols-4 gap-3 sm:gap-4"
        >
          {lights.map((lit, index) => (
            <button
              key={index}
              type="button"
              onClick={() => press(index)}
              aria-label={`Luz ${index + 1}: ${lit ? "acesa" : "apagada"}`}
              aria-pressed={lit}
              disabled={won}
              className={`aspect-square min-h-11 rounded-2xl border transition-colors motion-reduce:transition-none ${lit ? "border-paper/70 bg-paper shadow-[0_0_22px_rgba(237,243,239,0.3)]" : "border-white/15 bg-deep-green/40 hover:bg-deep-green"}`}
            />
          ))}
        </div>
        <p aria-live="polite" className="mt-6 min-h-6 text-sm text-paper">
          {won ? "Você acendeu todas as luzes!" : ""}
        </p>
        <button
          type="button"
          onClick={() => setLights(emptyBoard())}
          className="mt-4 min-h-11 rounded-full border border-white/20 px-5 text-sm text-muted hover:text-paper"
        >
          Recomeçar
        </button>
      </div>
    </main>
  );
}
