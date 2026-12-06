---
title: Preferências
description: Altere a interface e as configurações do aplicativo.
---

## Idioma da interface

Por padrão, o ZapTide segue o idioma da área de trabalho. Para escolher outro,
abra as preferências, acesse **Aparência → Idioma** e escolha **English**,
**Español** ou **Português (Brasil)**. Encerre com Ctrl+Q e abra novamente.
Escolha o idioma padrão do sistema para voltar a acompanhar a área de trabalho.
Controles padrão do GTK e diálogos do sistema seguem o idioma da área de trabalho.

Os nomes dos controles nas seções seguintes correspondem à interface em inglês.

## Preferências

Abra o menu principal do ZapTide e escolha **Preferences**.

As capturas mostram conversas fictícias.

### Aparência

Escolha tema claro, escuro ou do sistema, paleta personalizada e zoom. Também é
possível controlar o envio com Enter, fotos dos remetentes, dicas de atalhos e a
barra lateral translúcida. A transparência depende do suporte do compositor.

![Preferências de aparência com opções de tema e interface.](../../../../assets/preferences-appearance.png)

### Conta

Escolha se os nomes da agenda têm prioridade e se os contatos também são salvos
no telefone.

![Preferências de conta.](../../../../assets/preferences-account.png)

### Notificações

Ative notificações, prévias e som; ajuste o intervalo entre sons e os tempos para
ficar offline.

![Preferências de notificações.](../../../../assets/preferences-notifications.png)

### Armazenamento

Configure downloads automáticos por tipo de anexo, a pasta de downloads e a
limpeza de mídia antiga.

![Preferências de armazenamento com opções de download automático.](../../../../assets/preferences-storage.png)

### Segundo plano

Escolha se o ZapTide continua em execução após fechar a janela.

![Preferências de execução em segundo plano.](../../../../assets/preferences-background.png)

### Mensagens

Escolha a velocidade padrão de reprodução de mensagens de voz.

![Preferências de mensagens.](../../../../assets/preferences-messaging.png)

## Notificações

Em **Preferences → Notifications**, escolha se haverá som e o intervalo mínimo
entre sons. O padrão é de 30 segundos; há opções de nenhum intervalo até dois
minutos, compartilhadas entre conversas e contas. A área de trabalho controla
a reprodução, incluindo o modo Não perturbe e suas próprias configurações.

O Flatpak usa a versão 2 do portal de notificações para som. Outras instalações
usam o serviço de notificações da área de trabalho quando ele oferece som.
Se nenhum deles oferecer suporte ou se o som do aplicativo estiver desligado,
as notificações ainda chegam e a área de trabalho pode tocar seu próprio som.
Consulte a [atribuição do som](https://github.com/luminusOS/zaptide/blob/main/assets/sounds/README.md).

O ZapTide fica offline pouco depois de você sair ou parar de usá-lo, para que
o WhatsApp possa notificar seu telefone. O atraso é configurável em Notifications.
