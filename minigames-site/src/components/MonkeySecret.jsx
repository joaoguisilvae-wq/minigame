import { useEffect, useRef } from "react";

export default function MonkeySecret({ onClose, copyStatus, onCopy, binary }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      aria-labelledby="monkey-secret-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-white/15 bg-deep-blue p-6 text-paper shadow-2xl backdrop:bg-black/75 sm:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="monkey-secret-title" className="text-xl font-semibold">O macaco sabe de algo</h2>
        <button type="button" onClick={onClose} aria-label="Fechar" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 text-xl hover:bg-white/10">×</button>
      </div>
      <label htmlFor="monkey-binary" className="mt-5 block text-sm text-muted">Uma mensagem para descobrir:</label>
      <textarea
        id="monkey-binary"
        readOnly
        value={binary}
        onFocus={(event) => event.currentTarget.select()}
        rows={5}
        className="mt-2 w-full resize-none rounded-xl border border-white/15 bg-night/60 p-4 font-mono text-sm leading-6 text-paper"
      />
      <p role="status" className="mt-3 text-sm text-muted">{copyStatus}</p>
      <button type="button" onClick={onCopy} className="mt-4 min-h-11 w-full rounded-xl bg-deep-green px-4 py-3 font-medium text-paper hover:bg-white/15">Copiar mensagem</button>
    </dialog>
  );
}
