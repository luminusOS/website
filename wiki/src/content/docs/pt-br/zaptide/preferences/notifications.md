---
title: Preferências de notificações
description: Controle notificações, som e quando o ZapTide mostra você como offline.
sidebar:
  label: Notificações
---

Abra **Preferences → Notifications** para controlar alertas e seu status online.

![A página Notifications das preferências, com cada configuração destacada e numerada.](../../../../../assets/preferences-notifications.png)

## Notificações

1. **Desktop notifications**: avisa quando chegam mensagens enquanto você está
   ausente.
2. **Show previews**: inclui o remetente e o texto da mensagem na notificação.
   Desative para manter o conteúdo das mensagens fora das notificações.
3. **Notification sound**: toca um som curto junto com as notificações, quando a
   área de trabalho oferece suporte.
4. **Pause between sounds**: mensagens que chegam antes desse intervalo ficam
   em silêncio. As opções são **No pause**, **10 seconds**, **30 seconds**
   (padrão), **1 minute** e **2 minutes**. O intervalo é compartilhado entre
   conversas e contas.

A área de trabalho controla a reprodução, incluindo o modo Não perturbe e suas
próprias configurações de som. O Flatpak usa a versão 2 do portal de
notificações para som. Outras instalações usam o serviço de notificações da área
de trabalho quando ele oferece som. Se nenhum deles oferecer suporte ou se o som
do aplicativo estiver desligado, as notificações ainda chegam e a área de
trabalho pode tocar seu próprio som. Consulte a
[atribuição do som](https://github.com/luminusOS/zaptide/blob/main/assets/sounds/README.md).

## Status online

Enquanto o ZapTide mostra você como online, seu telefone não recebe
notificações. O ZapTide fica offline pouco depois de você sair dele ou parar de
usá-lo, para que o WhatsApp possa notificar o telefone.

5. **Go offline when I leave ZapTide**: quanto esperar depois que você troca de
   aplicativo ou bloqueia a tela. Escolha **After 10 seconds**, **After 1 minute**,
   **After 5 minutes** ou **Never**.
6. **Go offline when inactive**: quanto esperar sem digitar, clicar ou mover o
   ponteiro no ZapTide. Escolha **After 1 minute**, **After 5 minutes**,
   **After 15 minutes** ou **Never**.
