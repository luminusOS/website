---
title: Chamadas
description: Faça e receba chamadas experimentais.
---

:::caution
Nenhuma chamada de voz ou vídeo com um telefone foi verificada. A qualidade
do áudio, a interoperabilidade do vídeo, o toque na área de trabalho e a
interação com botões de notificação ainda não foram testados. Considere as
chamadas experimentais.
:::

Use o botão de telefone ou câmera em uma conversa individual. Chamadas
recebidas aparecem na janela principal e oferecem Answer e Decline em uma
notificação, inclusive para contas inativas. A tela da chamada tem controles
de microfone e câmera. Você pode navegar pelas conversas durante a chamada e
escolher **Return to call** na barra lateral.

![A aba Calls da barra lateral, com chamadas perdidas, feitas e recebidas.](../../../../assets/zaptide-calls-guide.webp)

1. A aba Calls lista o histórico de chamadas, inclusive as sincronizadas do
   telefone. Um contador mostra as chamadas perdidas que você ainda não viu.
2. Cada item mostra a pessoa, o tipo da chamada, o horário e a duração.
   Selecione um para ver os detalhes.

Os eventos nas conversas também registram as chamadas.

Apenas uma chamada pode estar ativa. Uma segunda oferece **Decline** ou
**End and answer**; ignorá-la registra uma chamada perdida. Não há espera
nem resposta de ocupado. Apenas uma chamada em espera é anunciada; uma
terceira apenas toca. Chamadas em grupo não tocam, e encerrar o aplicativo
encerra a chamada.

Escolha o microfone, o alto-falante e a câmera em
[Preferences → Messaging](../preferences/messaging/).

As chamadas usam servidores de retransmissão do WhatsApp por UDP.
Vídeo precisa de câmera, codificador H.264 (`openh264`
ou `x264`) e decodificador (`libav` ou `openh264`). Sem câmera, a chamada
pode continuar sem sua imagem. Fora de uma sandbox, o ZapTide tenta acesso
direto à câmera e depois usa o portal se não encontrar uma.

O Flatpak usa o portal da câmera sem acesso direto ao dispositivo. Recusar
o acesso ou deixar a solicitação sem resposta por um minuto interrompe uma
chamada de vídeo iniciada por você; uma chamada atendida continua sem sua
imagem. O acesso pelo portal foi testado fora de uma sandbox, mas não dentro
de um Flatpak compilado. A extensão `codecs-extra` do runtime GNOME fornece
x264 quando o repositório o oferece; o caso sem a extensão não foi testado.
O AppImage inclui um decodificador, mas seus plugins de codificação e câmera
não foram verificados. Chamadas de voz são o caminho suportado no AppImage,
sujeito ao aviso de teste acima.

O toque usa o tema de som da área de trabalho ou um som gerado. Chamadas
recebidas respeitam a configuração de notificações do aplicativo e o modo
Não perturbe. A sandbox pode não conseguir ler esse modo e tocar mesmo assim.
O toque de saída não é afetado. Atender ou recusar interrompe o toque recebido.
