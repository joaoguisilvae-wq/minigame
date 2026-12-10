import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const links = [
  { label: "Músicas", href: "#musicas" },
  { label: "Fotos", href: "#fotos" },
  { label: "Desenho", href: "#desenho" },
];

const LOGIN_EMAIL = "oprogramadortranquilo@gmail.com";
const LOGIN_PASSWORD = "Bob2023!";

function LoginDialog({ onClose, onLogin }) {
  const dialogRef = useRef(null);
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [recoveryFound, setRecoveryFound] = useState(false);

  function changeMode(nextMode) {
    setMode(nextMode);
    setErrors({});
    setRecoveryFound(false);
    setPassword("");
  }

  function handleSubmit(event) {
    event.preventDefault();
    const emailMatches = email.trim().toLowerCase() === LOGIN_EMAIL;
    if (mode === "recovery") {
      setErrors({
        email: emailMatches ? "" : "E-mail não encontrado no sistema.",
      });
      setRecoveryFound(emailMatches);
      return;
    }

    const nextErrors = {
      email: emailMatches ? "" : "E-mail incorreto.",
      password:
        password === LOGIN_PASSWORD
          ? ""
          : 'Senha incorreta. Senhas precisam de uma letra maiúscula e de um caractere especial como "!".',
    };
    setErrors(nextErrors);
    if (!nextErrors.email && !nextErrors.password) onLogin();
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      aria-labelledby="login-title"
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-white/15 bg-deep-blue p-7 text-paper shadow-2xl backdrop:bg-black/75 sm:p-9"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted">
            Que bom ter você aqui
          </p>
          <h2 id="login-title" className="mt-2 text-2xl font-semibold">
            {mode === "login" ? "Entrar" : "Esqueceu a senha?"}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar login"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-xl hover:bg-white/10"
        >
          ×
        </button>
      </div>
      <p className="mt-4 text-sm leading-6 text-muted">
        {mode === "login"
          ? "Entre no nosso cantinho."
          : "Digite seu e-mail para receber uma dica."}
      </p>
      <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
        <label className="block text-sm text-muted">
          E-mail
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setErrors((previous) => ({ ...previous, email: "" }));
              setRecoveryFound(false);
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            className="mt-2 block w-full rounded-xl border border-white/15 bg-night/60 px-4 py-3 text-base text-paper outline-none focus:border-white/60"
          />
          {errors.email && (
            <span
              id="login-email-error"
              role="alert"
              className="mt-2 block text-sm text-red-200"
            >
              {errors.email}
            </span>
          )}
        </label>
        {mode === "login" && (
          <label className="block text-sm text-muted">
            Senha
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setErrors((previous) => ({ ...previous, password: "" }));
              }}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "login-password-error" : undefined
              }
              className="mt-2 block w-full rounded-xl border border-white/15 bg-night/60 px-4 py-3 text-base text-paper outline-none focus:border-white/60"
            />
            {errors.password && (
              <span
                id="login-password-error"
                role="alert"
                className="mt-2 block text-sm text-red-200"
              >
                {errors.password}
              </span>
            )}
          </label>
        )}
        {recoveryFound && (
          <p
            role="status"
            className="rounded-xl bg-deep-green p-4 text-sm leading-6 text-paper"
          >
            Eu amo meu cachorrinho e não deixo meu irmãozinho de fora de nada!
          </p>
        )}
        <button
          type="submit"
          className="min-h-11 w-full rounded-xl bg-deep-green px-4 py-3 font-medium text-paper hover:bg-white/15"
        >
          {mode === "login" ? "Entrar" : "Ver dica"}
        </button>
        <button
          type="button"
          onClick={() => changeMode(mode === "login" ? "recovery" : "login")}
          className="min-h-11 w-full text-sm text-muted underline hover:text-paper"
        >
          {mode === "login" ? "Esqueceu a senha?" : "Voltar para o login"}
        </button>
      </form>
    </dialog>
  );
}

export default function NavBar({
  loggedIn,
  onLogin,
  onLogout,
  memoriesUnlocked,
  onOpenMemories,
}) {
  const [expanded, setExpanded] = useState(true);
  const [loginOpen, setLoginOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex flex-col items-center bg-night/95 pt-[env(safe-area-inset-top)]">
      <motion.div
        id="site-navigation"
        initial={false}
        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.25 }}
        inert={!expanded}
        className="w-full overflow-hidden border-b border-white/10 bg-night/95 shadow-lg backdrop-blur-md"
      >
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-4 sm:px-8"
        >
          <a
            href="#inicio"
            className="text-lg font-semibold tracking-tight text-paper"
          >
            Nosso cantinho<span className="text-muted">.</span>
          </a>
          <div className="order-3 flex w-full flex-wrap justify-center gap-x-5 text-sm text-muted sm:order-none sm:w-auto sm:gap-x-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center transition-colors hover:text-paper focus-visible:text-paper"
              >
                {link.label}
              </a>
            ))}
            {memoriesUnlocked && (
              <button
                type="button"
                onClick={onOpenMemories}
                className="inline-flex min-h-11 items-center transition-colors hover:text-paper focus-visible:text-paper"
              >
                Lembranças
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => (loggedIn ? onLogout() : setLoginOpen(true))}
            className="min-h-11 rounded-full border border-white/20 px-5 py-2 text-sm text-paper transition-colors hover:bg-white/10"
          >
            {loggedIn ? "Sair" : "Entrar"} <span aria-hidden="true">↗</span>
          </button>
        </nav>
      </motion.div>
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        aria-expanded={expanded}
        aria-controls="site-navigation"
        aria-label={expanded ? "Recolher navegação" : "Abrir navegação"}
        className="flex min-h-11 min-w-16 items-center justify-center rounded-b-xl border border-t-0 border-white/15 bg-night/95 px-6 text-lg leading-none text-muted hover:text-paper"
      >
        {expanded ? "⌃" : "⌄"}
      </button>
      {loginOpen && (
        <LoginDialog
          onClose={() => setLoginOpen(false)}
          onLogin={() => {
            onLogin();
            setLoginOpen(false);
          }}
        />
      )}
    </header>
  );
}
