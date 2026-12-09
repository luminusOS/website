---
title: Contas e atualizações
description: Conecte, alterne e remova contas e mantenha o ZapTide atualizado.
---

## Conecte e alterne contas

No telefone, abra **Aparelhos conectados** no WhatsApp e conecte o ZapTide com
um código QR ou com seu número de telefone.

![A janela do ZapTide com o avatar da conta e o menu principal destacados.](../../../../assets/zaptide-accounts-guide.webp)

1. O avatar adiciona ou troca de conta.
2. O menu principal reúne **Preferences** e os demais comandos do aplicativo.

**Remove Account…** desconecta uma conta e apaga seus dados locais. As outras
contas não são afetadas.

## Atualize o ZapTide

Instalações Flatpak feitas pelo repositório Luminus recebem atualizações com
`flatpak update`, pelo GNOME Software ou pelo Discover. Para atualizar um
pacote Flatpak, baixe a nova versão e substitua o nome do arquivo no comando,
ou passe a usar o repositório conforme as
[instruções de instalação](https://github.com/luminusOS/zaptide#install):

```sh
flatpak install --user --reinstall ./zaptide-vX.Y.Z-x86_64.flatpak
```

Para uma instalação de sistema, use `--system` no lugar de `--user`. AppImages
aceitam [AppImageUpdate](https://github.com/AppImageCommunity/AppImageUpdate),
que baixa apenas os blocos alterados. Substitua manualmente AppImages anteriores
à versão 0.7.2 uma vez, pois não contêm informações de atualização.

Após atualizar, encerre o aplicativo com Ctrl+Q ou pelo menu e abra-o novamente.
Fechar a janela com Ctrl+W pode deixar a versão antiga em execução. O ZapTide
não tem atualizador próprio.
