---
title: Mídia e downloads
description: Abra e gerencie mídias.
---

Fotos e vídeos reproduzíveis abrem no painel principal. Voltar ou Escape
retorna à conversa. Fotos aceitam zoom e navegação em álbuns; vídeos têm
controles de reprodução, volume e tela cheia. **View Caption** abre uma
legenda longa sem reduzir a mídia. **Open With Another App** também está
disponível. Para copiar uma foto baixada, clique nela com o botão direito
e escolha **Copy Image**.

## Enviar fotos, vídeos e áudios

Uma foto enviada como foto é endireitada, reduzida a no máximo 1600 pixels no
lado maior e salva de novo em JPEG, o que remove seus metadados, inclusive a
localização. Isso vale para JPEG, PNG, WebP, BMP e TIFF. Outros formatos de
imagem, como HEIC, AVIF ou SVG, não são enviados como foto porque não seria
possível remover os metadados. Envie-os como documento para compartilhar o
arquivo original.

Vídeos enviados em conversas são convertidos para MP4 quando necessário e têm
os metadados apagados. Vídeos publicados no seu status e arquivos de áudio
enviados em conversas têm os metadados apagados antes do envio, sem nova
codificação. O áudio abrange M4A, MP3, AAC, WAV, FLAC e Ogg Opus ou Vorbis.
Outros formatos de áudio não são enviados, nem um vídeo de status em formato
que não permita apagar os metadados. Envie um arquivo como documento para
compartilhá-lo sem alterações. Documentos, mensagens encaminhadas e figurinhas
mantêm o que já trazem.

Ative **HD** acima dos arquivos preparados para enviar fotos com até 2560 pixels
e vídeos com até 720p, em vez de 1600 pixels e 480p. Vale só para aquele envio,
como uma única cópia. Um vídeo que outros aplicativos talvez não reproduzam, ou
que seja maior que o tamanho escolhido, é convertido para H.264 antes do envio.
Enquanto um arquivo é enviado, a conversa o mostra esmaecido com um círculo de
progresso.

Quando alguém envia uma foto em HD, a conversa mostra a cópia padrão e um botão
**HD** com o tamanho da maior. Depois de baixada, a cópia HD substitui a padrão
na tela. Para baixar automaticamente as cópias HD de fotos novas, ative
**Preferences → Storage → Always download photos in HD**. Vídeos em HD ainda não
funcionam assim.

## Figurinhas e GIFs

GIFs são reproduzidos sem som enquanto estão visíveis. Ao ocultá-los, o
aplicativo libera os recursos de reprodução e recomeça quando aparecem.
Figurinhas Lottie são reproduzidas apenas com o subconjunto de animações
compatível, incluindo posições animadas em eixos separados. As demais mostram
um marcador.

No seletor de figurinhas, **Unstar** remove estrelas de mensagens correspondentes
em conversas desbloqueadas sem apagar arquivos salvos. **Remove** apaga cópias
correspondentes da pasta de figurinhas da conta sem alterar as estrelas.

Para ter uma página do seletor por pacote de figurinhas, copie arquivos `.webp`
para subpastas da pasta de figurinhas da conta, dentro de `packs/`. Cada página
recebe o nome da sua pasta.

## Outros arquivos

Áudio, PDF, EPUB, RTF, documentos de escritório, texto simples, Markdown, CSV
e arquivos compactados comuns abrem no aplicativo padrão. Outros documentos,
ou arquivos cujo conteúdo não corresponde ao nome, pedem confirmação. Entre
eles estão scripts, lançadores, instaladores, pacotes, páginas web, SVG,
PostScript e listas de reprodução. O Flatpak permite escolher o aplicativo.
Nomes muito longos são encurtados na pasta de downloads.

Em **Preferences → Storage → Delete old downloads**, escolha um prazo de
30 dias a um ano para remover anexos em cache. A limpeza ocorre após a
inicialização e a cada poucas horas. Mensagens, figurinhas salvas e arquivos
fora do cache de mídia permanecem. Arquivos em visualização ou reprodução
ficam protegidos. A mídia removida só pode ser baixada novamente enquanto
estiver disponível no WhatsApp.

A reprodução de mensagens de voz em 1,5x ou 2x precisa do plugin `scaletempo`
do GStreamer, fornecido por gst-plugins-good. Sem ele, 1x funciona e as
demais velocidades mostram um erro.
