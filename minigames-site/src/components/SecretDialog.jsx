import { useEffect, useRef, useState } from "react";

export default function SecretDialog({ onClose, onSubmit }) {
  const dialogRef = useRef(null);
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setMessage(onSubmit(password));
  }

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      aria-labelledby="secret-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-white/15 bg-deep-blue p-7 text-paper shadow-2xl backdrop:bg-black/75"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="secret-title" className="text-2xl font-semibold">
          Um segredo
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-xl hover:bg-white/10"
        >
          ×
        </button>
      </div>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block text-sm text-muted">
          Senha
          <input
            type="password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
              setMessage("");
            }}
            autoComplete="off"
            className="mt-2 block w-full rounded-xl border border-white/15 bg-night/60 px-4 py-3 text-base text-paper"
          />
        </label>
        {message && (
          <p role="status" className="text-sm leading-6 text-paper">
            {message}
          </p>
        )}
        <button
          type="submit"
          className="min-h-11 w-full rounded-xl bg-deep-green px-4 py-3 font-medium text-paper"
        >
          Descobrir
        </button>
      </form>
    </dialog>
  );
}
