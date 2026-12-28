---
title: Mensagens e privacidade
description: Envie e gerencie mensagens.
---

## Mensagens

### Escreva e abra conversas

![A janela do ZapTide com os controles do campo de mensagem destacados.](../../../../assets/zaptide-chat-guide.webp)

1. O avatar abre o menu da conta.
2. O clipe anexa fotos, vídeos e arquivos.
3. O botão de emoji abre o seletor de emojis.
4. O botão de figurinhas abre o seletor de figurinhas.
5. O microfone grava uma mensagem de voz.
6. O botão de envio envia a mensagem.

Em uma janela estreita, como a de um celular com Linux na vertical, emojis e
figurinhas não têm botões próprios. Abra o menu do clipe e escolha **Emoji** ou
**Sticker**.

Enter envia a mensagem e Shift+Enter insere uma linha; esse comportamento é
configurável. Escape dispensa seleção, edição ou resposta antes de fechar a
conversa. **Close Chat** volta à tela inicial, preserva rascunhos e não marca
mensagens como lidas. Escolher um emoji devolve o foco ao campo de mensagem.

Para gerenciar uma conversa sem abri-la, clique com o botão direito na linha
da barra lateral ou selecione-a e pressione Shift+F10. Para ampliar a foto
de um contato, abra **Contact Info** e selecione a foto. Pressione Escape ou
clique fora da imagem para fechá-la.

Os nomes têm prioridade sobre números: nome salvo do contato, nome do WhatsApp
e, por fim, número de telefone. Isso vale para mensagens, prévias na barra
lateral e notificações. Menções aparecem em negrito e na cor de destaque do tema.

Para iniciar uma conversa por número, abra **New Chat → New Contact**, escolha
o país e digite o número com o código de área. No Brasil, use o DDD tanto para
telefone fixo quanto para celular. Se o número começar com `+` ou `00`, o
ZapTide usa o código internacional digitado em vez do país selecionado.
Confira a prévia internacional antes de escolher **Add contact**. O aplicativo
consulta o número no WhatsApp somente após a confirmação.

### Formate mensagens

O campo de mensagem e os balões aceitam a formatação do WhatsApp:

````text
*negrito* _itálico_ ~riscado~
`código em linha`
```monoespaçado```
- item com marcador
1. item numerado
> citação
````

O campo mantém os delimitadores visíveis e envia o texto original. Itens de
lista mantêm a indentação ao quebrar linha, e links permanecem selecionáveis
e clicáveis. Balões se ajustam ao texto até o limite de largura da conversa;
nomes, citações e anexos podem precisar de mais espaço.

![Conversa de grupo no ZapTide com imagem, áudio, enquete e campo de mensagem.](../../../../assets/zaptide-media.webp)

As duas capturas mostram conversas fictícias.

A formatação ainda não atingiu os limites necessários de processamento e
memória para mensagens grandes com muita formatação e não está pronta para
lançamento. As compilações privadas de GTK e Pango usadas na investigação não
são dependências compatíveis.

### Exclua mensagens

**Delete for Me**, **Clear Chat** e **Delete Chat** removem mensagens neste
computador e solicitam a mesma remoção no telefone e nos outros aparelhos
conectados. A solicitação fica no arquivo criptografado até o ZapTide estar
conectado e concluir a sincronização do histórico. Após falhas repetidas ou
14 dias, o ZapTide desiste e os outros aparelhos mantêm as mensagens. Uma
solicitação para a conversa cobre apenas mensagens até a mais recente salva
neste computador; mensagens mais novas em outros aparelhos permanecem.
Uma conversa sem mensagens salvas é removida apenas daqui. Exclusões feitas
no telefone são aplicadas aqui. Dados ausentes, um arquivo reiniciado ou uma
sincronização incompleta nunca apagam conteúdo no telefone.

## Visualização única, mensagens fixadas e temporárias

Fotos, vídeos e mensagens de voz enviados para visualização única aparecem
como mídia comum, com a indicação **View once**. Se o WhatsApp não entregar
o conteúdo a este dispositivo, a conversa mostra um marcador. O ZapTide
não envia mensagens de visualização única e não apaga a mídia após a abertura.

**Pin** no menu de uma mensagem a fixa para todos por 24 horas, 7 dias ou
30 dias; **Unpin** a desafixa. A fixação mais recente aparece em uma barra
acima da conversa; clique nela para ir à mensagem. Uma linha na conversa
informa quem fixou a mensagem.

Os detalhes da conversa mostram **Disappearing messages**. Em uma conversa
individual, ou em grupo no qual você é administrador, escolha desativado,
24 horas, 7 dias ou 90 dias. O ZapTide envia mensagens com o prazo da conversa.
Após um prazo conhecido, as mensagens deixam de aparecer em novas páginas
do histórico e em prévias. Uma limpeza periódica as remove do arquivo local
e fecha visualizadores abertos que as contenham. Arquivos usados por outras
mensagens, fora do cache ou que o aplicativo não consegue identificar como
seus permanecem no disco. Mensagens reconhecidas como guardadas são isentas.
A remoção é local e nunca pede exclusão em outros aparelhos. Uma linha na
conversa informa mudanças no prazo.

Escolha **Keep** no menu de uma mensagem temporária elegível para guardá-la.
Ela mostra o marcador **Kept**. **Unkeep** restaura o prazo original; se
ele já tiver passado, a mensagem pode desaparecer imediatamente.

## Conversas arquivadas

Escolha **Archive Chat** e confirme para tirar uma conversa da lista
principal. **Unarchive Chat** a traz de volta sem pedir confirmação.

Escolha **Archived** no topo da lista de conversas, ou **Archived Chats** no
menu da conversa aberta. A linha aparece quando a conta ativa tem pelo menos uma
conversa arquivada desbloqueada. Se não a vir, limpe a busca e os filtros e saia
de qualquer lista personalizada. O contador mostra quantas conversas arquivadas
têm mensagens não lidas.

O arquivo tem busca e filtros próprios, e a conversa aberta continua aberta. A
seta de voltar restaura a busca, os filtros e a posição de rolagem da lista
principal. Abrir uma conversa por uma notificação pode redefini-los se a
conversa ficaria oculta de outra forma.

O ZapTide salva a alteração localmente primeiro. Se não conseguir enviá-la, ele
avisa e não tenta de novo após reconectar. Alterações feitas em dois aparelhos
quase ao mesmo tempo também podem deixá-los fora de sincronia. Se uma conversa
mostrar **archive status uncertain**, confira no celular. Clique com o botão
direito na conversa da lista e escolha **Review Archive Status…**;
**Acknowledge** dispensa o aviso sem sincronizar a conversa.
