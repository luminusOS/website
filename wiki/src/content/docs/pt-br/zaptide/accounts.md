---
title: Contas e atualizações
description: Gerencie contas e atualizações.
---

Conecte a conta pela opção **Aparelhos conectados** do WhatsApp, usando um
código QR ou seu número de telefone. O avatar adiciona ou troca de conta.
**Remove Account…** desconecta a conta e apaga seus dados locais; as outras
contas não são afetadas.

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
