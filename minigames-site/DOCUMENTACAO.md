# Documentação do projeto — Nosso cantinho

## Visão geral

Site pessoal feito para celulares, com navegação recolhível, músicas, fotografias, um quadro de desenho e pequenas áreas secretas. É uma aplicação React de página única: as telas de desafio e de lembranças são trocadas pelo estado da aplicação, sem rotas ou servidor próprios.

## Tecnologias e execução

- React e Vite para a aplicação; Tailwind CSS para a maior parte dos estilos.
- Motion para transições das capas, das fotos, das lembranças, da navegação e do botão de voltar. O fundo usa partículas discretas em azul e verde com tsParticles, além de uma animação CSS de gradientes desfocados. Com movimento reduzido, as partículas ficam paradas e a animação do gradiente é desativada.
- A paleta é definida em `src/index.css`, usando preto, azul escuro e verde escuro com tons claros para o texto. Os efeitos de fundo também ficam nesse arquivo.

Na pasta `minigames-site`, use `pnpm install` e `pnpm dev`. Os comandos `npm run lint` e `npm run build` verificam, respectivamente, o código com ESLint e a compilação de produção. `npm run preview` permite visualizar o build localmente.

## Organização

| Local | Função |
| --- | --- |
| `src/App.jsx` | Estado de login e desbloqueios, alternância entre telas e regra do desafio de luzes. |
| `src/components/NavBar.jsx` | Barra fixa recolhível e formulários de login e recuperação. |
| `src/components/Body.jsx` | Composição da página inicial e suas três áreas. |
| `src/components/MusicSection.jsx` | Carrossel e reprodução de músicas. |
| `src/components/PhotoSection.jsx` | Galeria paginada de seis fotos. |
| `src/components/DrawingSection.jsx` | Quadro de desenho com mouse ou toque. |
| `src/components/LightsPuzzle.jsx` | Tabuleiro e interface do desafio de luzes. |
| `src/components/SecretDialog.jsx` e `Memories.jsx` | Entrada da senha do segredo e página de lembranças. |
| `src/components/BackButton.jsx` | Botão de voltar reutilizado nas telas secundárias. |
| `src/data/media.js` | Lista de músicas e descrições das fotos. |
| `src/hooks/useSavedState.js` | Leitura, validação e gravação de progresso no navegador. |
| `public/fotos/` | Fotografias usadas na galeria e nas lembranças. |

## Funcionalidades

### Navegação e login

A barra no topo apresenta links para músicas, fotos e desenho, além do login. A seta abaixo recolhe ou abre a barra. O formulário verifica separadamente o e-mail e a senha; a recuperação pede o e-mail e exibe uma dica quando ele corresponde ao cadastro. Após entrar, o botão muda para “Sair”.

**O login é apenas uma interação local, não uma proteção de acesso.** As credenciais e a validação estão no código entregue ao navegador e podem ser inspecionadas ou alteradas. A sessão salva no navegador também pode ser alterada pelo usuário. As fotografias em `public/` não são privadas e podem ser acessadas diretamente caso o site seja publicado. Para proteção real, é necessário implementar autenticação e autorização no servidor e armazenamento protegido para os arquivos.

### Músicas

O carrossel mostra uma capa central e partes das capas vizinhas, com bordas desfocadas e transição horizontal. As setas e as capas permitem selecionar uma faixa; no celular também é possível deslizar horizontalmente. No computador, a roda do mouse percorre as faixas quando o ponteiro está sobre o cartão de músicas e volta à rolagem normal nas extremidades. Fora do cartão, a página rola normalmente.

As músicas configuradas usam o YouTube incorporado, com seus próprios controles e um link alternativo para o vídeo. Alguns vídeos podem impedir incorporação. O componente também aceita um arquivo de áudio local, com controles e linha do tempo próprios. A faixa não começa automaticamente quando selecionada; a reprodução depende da interação do visitante e das regras do navegador.

### Fotos e desenho

A galeria possui 29 imagens organizadas em cinco páginas, com setas para avançar ou voltar. Exibe duas colunas no celular e três em telas maiores. As imagens usam carregamento progressivo e descrições alternativas. Ao voltar das telas de lembranças ou do desafio de luzes, a galeria retorna à primeira página.

O quadro permite desenhar com mouse ou toque e limpar o canvas. O desenho é temporário: não é salvo ao sair ou atualizar a página.

### Segredos e desafio

Depois do login, uma seta discreta à esquerda abre o desafio 4 × 4. Todas as luzes começam apagadas; tocar em uma posição alterna apenas seus vizinhos acima, abaixo, à esquerda e à direita. O objetivo é acender todas. Ao completar o desafio, aparecem espaços que indicam o tamanho das palavras do enigma das lembranças.

O círculo no canto inferior direito abre um diálogo de senha. Letras maiúsculas em posições incomuns nos textos da página inicial formam uma pista, na ordem de leitura. A senha ignora diferenças entre maiúsculas e minúsculas e espaços, mas mantém a pontuação. A senha correta libera o botão “Lembranças” na navegação. A página exibe seis fotos com textos personalizados; o visitante avança tocando na foto ou nas setas. Há até três letras discretas por tela, compondo juntas um anagrama. As frases, fotos escolhidas, posições das letras e possíveis fundos individuais são configurados em `src/components/Memories.jsx`.

O botão de voltar das telas secundárias mostra uma seta dentro de um círculo e se expande ao passar o mouse ou receber foco. Em telas de toque, o primeiro toque revela o texto e o segundo retorna.

Após concluir o desafio de luzes e visitar cada uma das seis lembranças, a foto do macaco na galeria passa a abrir uma mensagem em binário. Ao abri-la, o site tenta copiar a mensagem automaticamente; se o navegador bloquear a cópia, é possível selecioná-la e copiá-la manualmente.

A última senha também é digitada no círculo de segredo e ignora maiúsculas e espaços, mantendo a pontuação. Ao acertá-la, o círculo desaparece e um botão para uma página futura aparece ao lado do macaco. O botão permanece desativado até essa página ser criada.

## Progresso no navegador

O hook `useSavedState` guarda valores no `localStorage` com o prefixo `nosso-cantinho:v1:`. São salvos o estado de login, os desbloqueios de lembranças e da página futura, as lembranças visitadas, as 16 luzes e os índices da música, da página de fotos e da lembrança. O registro de visitas começa com esta versão: visitantes que já tinham passado pelas lembranças precisam abri-las novamente. Senhas digitadas não são gravadas nesse armazenamento. Sair encerra o login, mas preserva os desbloqueios e o tabuleiro, inclusive após completar o desafio.

Os dados pertencem ao navegador e à origem do site: outro dispositivo, outro navegador, outra porta local ou uma versão publicada terá armazenamento separado. Ao limpar os dados do navegador, o progresso é perdido. Se o armazenamento estiver indisponível, a aplicação continua funcionando, mas as alterações não são persistidas. A página retorna à tela inicial após uma recarga; o progresso fica disponível ao acessar novamente cada área.

## Manutenção de conteúdo

### Músicas

Edite `songs` em `src/data/media.js`. Para um vídeo do YouTube, use `{ title, artist, youtubeId }`, sendo `artist` opcional e `youtubeId` o valor de `v` no endereço. Para áudio local, coloque os arquivos em `public/` e use `{ title, artist, cover, audio }`, com caminhos como `/musicas/faixa.mp3`; a capa e o artista são opcionais. Não há download automático dos vídeos.

### Fotografias

Os arquivos da galeria são numerados em `public/fotos/` como `foto-01.jpeg`, `foto-02.jpeg` e assim por diante. Para acrescentar uma foto, use o próximo número e acrescente a descrição correspondente ao fim de `photoDescriptions` em `src/data/media.js`. A galeria coloca `foto-05.jpeg` (o macaco) por último, independentemente da ordem dos arquivos. As fotos de lembranças ficam em `public/Lembranças/` e são configuradas, junto com suas descrições, em `src/components/Memories.jsx`.

## Limitações e próximos passos

- Validar as telas, os gestos e o fundo animado em celulares e navegadores reais, inclusive com movimento reduzido.
- Verificar se cada vídeo do YouTube permite reprodução incorporada e se as mídias usadas podem ser publicadas.
- Definir os fundos individuais das lembranças e outros enigmas desejados.
- Adicionar autenticação e proteção de arquivos no servidor antes de tratar o conteúdo como privado.
- O desenho ainda não é persistido, e a seleção da música não guarda sua posição de reprodução.
