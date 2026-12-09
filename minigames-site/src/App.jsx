import { PreviewCard } from "./components/PreviewCard";

function App() {
  return (
    <>
      <main className="flex min-h-screen items-center justify-center bg-night px-5 py-12 sm:px-8">
        <div className="w-full max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">
            Um espaço para jogar
          </p>
          <h1 className="mt-5 max-w-xl text-4xl font-semibold tracking-tight sm:text-6xl">
            Pequenos jogos, grandes momentos.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-muted sm:text-lg">
            Estamos preparando um cantinho especial. Por enquanto, explore uma
            amostra do que vem por aí.
          </p>
          <PreviewCard />
        </div>
      </main>
      <footer>
        <div className="border-t border-muted/20 bg-night/50 py-8">
          <div className="w-full max-w-4xl">
            <p className="text-center text-sm text-muted">
              © {new Date().getFullYear()} Minigames. Todos os direitos
              reservados.
            </p>
          </div>
          <div className="mt-5 flex items-center justify-center gap-4 text-sm text-muted">
            <p>Minhas redes:</p>
            <a
              href="https://www.instagram.com/oprogramadortranquilo/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline transition-colors hover:text-primary"
            >
              Instagram
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
