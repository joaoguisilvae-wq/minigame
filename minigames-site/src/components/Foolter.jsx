const Foolter = () => {
  return (
    <footer>
      <div className="border-t border-muted/20 bg-night/50 py-8">
        <div className="w-full max-w-4xl">
          <p className="text-center text-sm text-muted">
            © {new Date().getFullYear()} Minigames. Todos os direitos
            reservados.
          </p>
        </div>

        <div className="mt-5 flex items-center justify-center gap-4 text-sm text-muted">
          <div className="flex flex-col items-center gap-1">
            <p>Contate-me:</p>
            <a
              href="https://www.instagram.com/oprogramadortranquilo/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline transition-colors hover:text-primary"
            >
              Instagram
            </a>
            <a
              href="mailto:oProgramadorTranquilo@gmail.com"
              className="underline transition-colors hover:text-primary"
            >
              oProgramadorTranquilo
            </a>
          </div>
          <div>
            <p>Repositório:</p>
            <a
              href="https://github.com/joaoguisilvae-wq/minigame/tree/main"
              target="_blank"
              rel="noopener noreferrer"
              className="underline transition-colors hover:text-primary"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Foolter;
