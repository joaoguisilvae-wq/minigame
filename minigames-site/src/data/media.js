// Arquivos em public podem ser referenciados por caminhos como '/musicas/faixa.mp3'.
export const songs = [
  { title: "Perdição", artist: "L7NNON", youtubeId: "uzSme3PRhZ0" },
  { title: "Vadio", youtubeId: "H__91fLn6Wo" },
  { title: "Deusa", youtubeId: "tB7kvDZav00" },
  { title: "BB", youtubeId: "DkVCb-81KFU" },
  { title: "Facada no peito", artist: "Ikaro Ogãn", youtubeId: "a5BScARyP0Y" },
  { title: "Deu meia-noite", youtubeId: "Bte0jIJen0k" },
  // { title: 'Nome da música', artist: 'Artista', cover: '/capas/capa.jpg', audio: '/musicas/faixa.mp3' },
];

const photoDescriptions = [
  "Duas pessoas brincando ao ar livre",
  "Urso de pelúcia rosa com uma carta",
  "Duas pessoas próximas, olhando uma para a outra",
  "Pessoa sentada olhando para baixo",
  "Imagem de um gorila",
  "Três amigos tirando uma selfie ao ar livre",
  "Retrato de uma pessoa de cabelo cacheado",
  "Duas pessoas em uma selfie carinhosa",
  "Grupo de amigos reunidos em uma comemoração",
  "Nome e desenhos coloridos pintados na nuca",
  "Selfie de perto em uma sala",
  "Retrato em uma sala com amigos ao fundo",
  "Duas pessoas sorrindo em um ambiente pouco iluminado",
  "Pessoa dormindo enrolada em um cobertor",
  "Pessoa fazendo careta com comida na mão",
  "Três amigos sentados na grama",
  "Dois amigos em um parque",
  "Duas pessoas de roupa social tirando uma selfie",
  "Dois amigos sorrindo em um parque",
  "Duas pessoas fazendo careta em um parque",
  "Grupo de amigos reunidos ao ar livre",
  "Pôr do sol sobre a cidade",
  "Pessoa em pé em um estacionamento",
  "Duas amigas tirando uma selfie em um parque",
  "Duas pessoas sorrindo em uma selfie",
  "Selfie de perto com óculos",
  "Convite de formatura com um retrato",
  "Dois desenhos de retratos em folhas de papel",
  "Selfie de uma pessoa usando óculos escuros",
];

export const photos = photoDescriptions.map((alt, index) => ({
  src: `${import.meta.env.BASE_URL}fotos/foto-${String(index + 1).padStart(2, "0")}.jpeg`,
  alt,
}));
