import BackButton from "./BackButton";

export default function FinalPage({ onBack }) {
  return (
    <main className="relative flex min-h-screen flex-col items-center px-5 text-center">
      <BackButton onBack={onBack} />
      <h1 className="absolute left-0 right-0 top-0 px-16 pt-12 text-4xl font-semibold tracking-tight sm:pt-16 sm:text-5xl">
        Te Amo <span aria-label="coração">❤️</span>
      </h1>
      <div className="flex min-h-screen w-full max-w-lg items-center justify-center py-32 flex-col gap-3">
        <p className="text-base leading-7 text-muted sm:text-lg">
          Eu não to com tanta criatividade no momento klsksks, mas eu queria
          agradecer por sempre estar ao meu lado, por sempre me desculpar e
          perdoar nn mesmo eu fazendo as maiores burradas, eu sou imensamente
          grato por você meu amor❤️.
        </p>{" "}
        <p className="text-base leading-7 text-muted sm:text-lg">
          Eu to vendo q vou chorar sabado ksksks ai deus ksksksk, sinto muito
          por não poder te dar um presente de verdade, mas eu espero que esse
          site seja um presente legal pra você, eu fiz com muito carinho e amor,
          espero que você goste hehe, eu senti muito a sua falta nesses meses, e
          só a possibilidade de te ver dnv me mudou completamente, admito que
          fiquei bem estressado quando me mandou mensagem hj falando que estava
          pensando se era realmente certo me ver fiquei com dor de cabeca e td
          pensativo kjskksks, mas eu entendo seus motivos e ja te disse q te
          admiro muito por isso.
        </p>
        <p className="text-base leading-7 text-muted sm:text-lg">
          Vou comecar a me despedir pq nn quero scroll na pagina ksksk, mas eu
          te amo muito meu amor, e espero que o tempo passe voando pra podermos
          termos nosso cantinho, um só pra nós. <br />
          te amo imensamente❤️
        </p>
        <span className=" text-xs tracking-tight text-muted sm:text-base opacity-40">
          sem letra maiuscula no começo pq nn é de hj e sem ponto final pq nn
          tem fim
        </span>
      </div>
    </main>
  );
}
