# Nosso cantinho

Site em React e Vite, com Tailwind CSS e Motion.

Para detalhes das telas, dos segredos, do progresso salvo e das limitações de segurança, consulte [DOCUMENTACAO.md](./DOCUMENTACAO.md).

## Executar

Instale as dependências com `pnpm install` e inicie o servidor com `pnpm dev`. Também é possível usar `npm run dev` se as dependências já estiverem instaladas. Para verificar o projeto, execute `npm run lint` e `npm run build`.

## Adicionar músicas e fotos

Coloque os arquivos dentro da pasta `public`, por exemplo em `public/musicas`, `public/capas` e `public/fotos`. Para músicas, edite a lista em `src/data/media.js` usando caminhos a partir de `/`:

```js
export const songs = [
  { title: 'Música no YouTube', youtubeId: 'ID_DO_VIDEO' },
  { title: 'Nossa música', artist: 'Artista', cover: '/capas/capa.jpg', audio: '/musicas/musica.mp3' },
]

```

Para vídeos do YouTube, use `youtubeId` com o valor após `v=` no link; a miniatura e o player serão carregados pelo YouTube. Para arquivos locais, informe `audio` e opcionalmente `cover`. O artista é opcional.

As fotos ficam em `public/fotos`, numeradas como `foto-01.jpeg`, `foto-02.jpeg` e assim por diante. Para adicionar outra, use o próximo número e acrescente uma descrição correspondente ao fim de `photoDescriptions` em `src/data/media.js`. A galeria mostra seis por página. O desenho é temporário e não é salvo ao sair da página.
