const Footer = () => {
  return (
    <footer className="border-t border-muted/20 bg-night/50">
      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 py-10 text-center text-sm text-muted sm:px-8">
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          <div className="flex flex-col items-center">
            <p className="mb-1 font-medium text-paper">Contate-me</p>
            <a
              href="https://www.instagram.com/oprogramadortranquilo/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-paper"
            >
              Instagram
            </a>
            <a
              href="mailto:oProgramadorTranquilo@gmail.com"
              className="inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-paper"
            >
              oProgramadorTranquilo@gmail.com
            </a>
          </div>
          <div className="flex flex-col items-center">
            <p className="mb-1 font-medium text-paper">Repositório</p>
            <a
              href="https://github.com/joaoguisilvae-wq/minigame/tree/main"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center underline underline-offset-4 transition-colors hover:text-paper"
            >
              GitHub
            </a>
          </div>
        </div>
        <p className="mt-8 leading-6">
          © {new Date().getFullYear()} Minigames. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
