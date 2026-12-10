import { useRef } from "react";

export default function DrawingSection() {
  const canvasRef = useRef(null);
  const drawing = useRef(false);

  function point(event) {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) * canvas.width) / rect.width,
      y: ((event.clientY - rect.top) * canvas.height) / rect.height,
    };
  }

  function start(event) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = true;
    const ctx = canvasRef.current.getContext("2d");
    const { x, y } = point(event);
    ctx.strokeStyle = "#edf3ef";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 0.01, y + 0.01);
    ctx.stroke();
  }

  function draw(event) {
    if (!drawing.current) return;
    const { x, y } = point(event);
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineTo(x, y);
    ctx.stroke();
  }

  function stop() {
    drawing.current = false;
  }
  function clear() {
    const canvas = canvasRef.current;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
  }

  return (
    <section
      id="desenho"
      className="scroll-mt-52 border-t border-white/10 py-20 sm:scroll-mt-36 sm:py-24"
      aria-labelledby="drawing-title"
    >
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="section-label">03 / Para criar</p>
          <h2 id="drawing-title" className="section-title">
            Deixe sua marca<span className="text-muted">.</span>
          </h2>
          <p className="mt-4 max-w-lg leading-7 text-muted">
            Um espaço em branco para rabiscar o que vier à cabeça.
          </p>
        </div>
        <button
          type="button"
          onClick={clear}
          className="rounded-full border border-white/20 px-5 py-2.5 text-sm hover:bg-white/10"
        >
          Limpar desenho <span aria-hidden="true">↺</span>
        </button>
      </div>
      <div className="mt-10 rounded-3xl border border-white/10 bg-deep-green/40 p-3 sm:p-5">
        <canvas
          ref={canvasRef}
          width="900"
          height="600"
          onPointerDown={start}
          onPointerMove={draw}
          onPointerUp={stop}
          onPointerCancel={stop}
          onLostPointerCapture={stop}
          aria-label="Quadro de desenho: desenhe com o mouse ou com o toque"
          className="block aspect-[3/2] w-full touch-none rounded-2xl bg-night/70"
        />
      </div>
      <p className="mt-3 text-xs leading-5 text-muted">
        Desenhe com o mouse ou com o dedo. O desenho é temporário e será apagado
        ao sair da página.
      </p>
    </section>
  );
}
