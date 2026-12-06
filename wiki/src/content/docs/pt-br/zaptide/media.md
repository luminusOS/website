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

GIFs são reproduzidos sem som enquanto estão visíveis. Ao ocultá-los, o
aplicativo libera os recursos de reprodução e recomeça quando aparecem.
Figurinhas Lottie são reproduzidas apenas com o subconjunto de animações
compatível, incluindo posições animadas em eixos separados. As demais mostram
um marcador.

No seletor de figurinhas, **Unstar** remove estrelas de mensagens correspondentes
em conversas desbloqueadas sem apagar arquivos salvos. **Remove** apaga cópias
correspondentes da pasta de figurinhas da conta sem alterar as estrelas.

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
