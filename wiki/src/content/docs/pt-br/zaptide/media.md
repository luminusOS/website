---
title: Mídia e downloads
description: Abra e gerencie mídias.
---

## Abra uma foto ou ouça uma mensagem de voz

![Conversa em grupo com uma foto, o botão de reprodução de uma mensagem de voz e o controle de velocidade.](../../../../assets/zaptide-media.webp)

1. Selecione a foto para ampliar ou percorrer o álbum. Pressione Escape ou
   use **Back** para voltar à conversa.
2. Selecione o triângulo para ouvir a mensagem de voz.
3. Para mudar a velocidade, selecione o valor que aparece à direita do áudio,
   neste caso **1×**.

Os vídeos abrem no mesmo painel, com controles de volume e tela cheia.
**View Caption** abre uma legenda longa sem reduzir a foto ou o vídeo.
Você também pode escolher **Open With Another App**. Para copiar uma foto
baixada, clique nela com o botão direito e escolha **Copy Image**.

## Enviar fotos, vídeos e áudios

![Foto pronta para envio, com o clipe, a prévia, a opção HD e o botão de envio em destaque.](../../../../assets/zaptide-attachments-guide.webp)

1. Abra o menu do clipe. Escolha **Gallery** para fotos e vídeos ou **Files**
   para enviar o arquivo original como documento.
2. Confira a prévia. Para remover um arquivo antes do envio, selecione **×**.
3. Se quiser uma resolução maior, ative **HD** acima da prévia. A escolha
   vale só para esse envio.
4. Selecione o avião de papel para enviar o anexo.

Em **HD**, as fotos podem ter até 2560 pixels no lado maior e os vídeos, até
720p. Os limites padrão são 1600 pixels e 480p. O ZapTide envia uma única
cópia. Durante o envio, o anexo aparece esmaecido com um círculo de progresso.

### Formatos e metadados

Ao enviar uma foto, o ZapTide corrige a orientação, ajusta o tamanho à
resolução escolhida e salva a imagem em JPEG. Isso remove os metadados,
inclusive a localização. A conversão vale para JPEG, PNG, WebP, BMP e TIFF. Outros formatos de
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

O ZapTide converte o vídeo para H.264 se ele passar do tamanho escolhido ou
se outros aplicativos puderem ter dificuldade para reproduzi-lo.

### Receba fotos em HD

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
