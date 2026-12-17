---
title: Listas e limitações
description: Gerencie listas personalizadas e consulte limitações.
---

Listas personalizadas criadas no telefone identificam conversas e filtram a
lista de conversas. Comunidades e administração de grupos não são compatíveis.

![A lista de conversas com etiquetas de listas em cada conversa e o botão de filtro destacado.](../../../../assets/zaptide-lists-guide.webp)

1. O botão de filtro escolhe a lista exibida. O nome da lista ativa continua
   visível acima da lista de conversas.
2. Cada conversa mostra as listas a que pertence como etiquetas coloridas.

No menu de contexto de uma conversa, **Add to List** a
adiciona a uma lista ou a remove de uma lista marcada. O ZapTide confirma
a alteração somente quando sua cópia sincronizada a apresenta. Durante
atualização, indisponibilidade ou falta de conexão, o menu mantém **Add to
list** visível e explica por que não pode ser usado. Canais e transmissões
não podem ser adicionados.

## Crie uma lista

Abra seu perfil e escolha **Manage lists** para ver, criar, renomear e apagar
listas editáveis. **New list** pede um nome de até 25 caracteres que nenhuma
outra lista usa, sem diferenciar maiúsculas ou espaços nas pontas. Se a conexão
ou as listas estiverem temporariamente indisponíveis, o diálogo preserva o
nome digitado. No menu de uma conversa, **Add to List → New List…** abre o
diálogo com essa conversa selecionada.

O diálogo oferece oito cores. A selecionada inicialmente é a que o ZapTide
atribuiria à lista; escolha outra com o mouse ou as setas. O aplicativo coloca
a lista por último e só a mostra quando sua cópia sincronizada a inclui.
Isso pode levar algum tempo. Se a lista sincronizada para o identificador
escolhido não corresponder à solicitada, o ZapTide informa um conflito e não
tenta novamente. Confira suas listas antes de repetir. Se o nome já estiver
em uso, escolha outro.

## Selecione conversas

Em **Chats**, escolha **Add chats and groups** para pesquisar e selecionar
conversas e grupos disponíveis. A contagem inclui seleções que não aparecem
no seletor. **Done** mantém a seleção no diálogo da lista; **Cancel** descarta
as alterações feitas no seletor. A seleção só é salva ao escolher **Create**
ou **Save** no diálogo da lista. Ao criar uma lista, o ZapTide tenta adicionar
as conversas selecionadas depois da criação.

## Edite uma lista

Escolha o lápis ao lado de uma lista para mudar nome, cor ou conversas. O nome
atual fica selecionado para substituição; a cor atual também fica selecionada
se for uma das oito. Com nome válido e lista disponível, **Save** é habilitado
quando nome, cor ou seleção mudam. O nome e a cor anteriores continuam visíveis
durante a sincronização. Se a lista for o filtro ativo, o filtro mantém as
conversas e mostra o novo nome após a sincronização. Se a lista mudar antes de
o ZapTide enviar a renomeação, feche e reabra o editor para conferir o nome.
Edições simultâneas em outro aparelho ainda podem entrar em conflito; o
ZapTide não reenvia uma renomeação não confirmada.

## Confira os resultados

Criações e edições podem ter resultados parciais: algumas alterações de
conversas podem funcionar, falhar, não ser tentadas ou ficar sem confirmação.
Se a mudança de nome ou cor não for confirmada, o ZapTide não tenta as
alterações de conversas que a acompanham. Confira a lista depois da
sincronização antes de fazer novas alterações. Após uma edição de conversas
que possa ser tentada novamente, revise a seleção reconciliada antes de
salvar: escolhas anteriores podem ser descartadas. Para alterações que
precisam de atenção, escolha **View Results** no diálogo de resultado.
Use **Previous Page** e **Next Page** para navegar ou **Close** para sair
e deixar os resultados disponíveis para depois.

Em **Manage lists**, **View Last Results** reabre o lote mais recente retido
que precisa de atenção. Os resultados ficam temporariamente na memória da
conta ativa e são descartados ao trocar de conta ou sair. Para remover um
lote antes disso, abra-o e escolha **Discard Results**. Se houver outro lote
retido, **View Last Results** passa a abrir o próximo mais recente. Esses
controles não repetem alterações.

## Exclua uma lista

Excluir uma lista a remove dos aparelhos, mas não remove suas conversas ou
grupos. Ela continua visível enquanto a exclusão sincroniza. Se era o filtro
selecionado, a barra lateral volta a **Any list** quando a exclusão aparece
na cópia sincronizada. Se o nome tiver mudado antes do envio da solicitação,
revise-o e confirme novamente.

## Sincronização e disponibilidade

O ZapTide não reordena listas. Ele usa a ordem do catálogo sincronizado;
confira no telefone se a ordem exata for importante. As cores aproximam o
design do ZapTide e não são uma paleta verificada do WhatsApp; cores
desconhecidas aparecem neutras. O filtro aparece apenas após o aplicativo
receber uma cópia completa das listas, e o nome da lista ativa permanece acima
das conversas. Uma lista criada ou esvaziada no telefone pode demorar cerca
de 30 segundos para aparecer.

Se uma conta já conectada nunca tiver recebido uma cópia completa, o ZapTide
pode solicitá-la automaticamente ao WhatsApp. A recuperação tem limite de
três tentativas até uma cópia completa verificada; uma interrupção pode
consumir uma tentativa mesmo sem enviar a solicitação. A sincronização normal
ainda pode estabelecer essa cópia e reiniciar o limite. Consulte o
[contrato de recuperação](https://github.com/luminusOS/zaptide/blob/main/docs/architecture-contracts.md).
O filtro e o diálogo de listas mostram **Updating lists…** durante a
recuperação. Se o diálogo mostrar **Lists unavailable**, **Try again** verifica
apenas a cópia local. Ele não solicita outro download e não ultrapassa o limite
automático. O diálogo distingue listas indisponíveis de uma verificação que
não pôde ser concluída.

Após a terceira tentativa automática, ou se o WhatsApp recusar a solicitação,
o ZapTide para de pedir e mostra **Lists unavailable** no lugar de **Updating
lists…**. Não há solicitação manual. A contagem persiste após reiniciar, e
as listas no telefone não são alteradas. Elas aparecem quando a sincronização
normal fornece uma cópia completa. Isso também encerra o limite, exceto se o
WhatsApp tiver recusado a solicitação. Desconectar e conectar novamente começa
com um registro vazio, mas também apaga as conversas locais deste dispositivo;
use essa opção apenas como último recurso.

Se o ZapTide for fechado ou a conta desconectada enquanto uma solicitação ao
WhatsApp ainda não tiver resposta, ele aguarda até 10 segundos e continua.
A solicitação não é cancelada e a tentativa continua contada.

Os canais aceitam apenas texto e enquetes enviados pelo ZapTide. Há atalhos de teclado e rótulos
para leitores de tela, mas a acessibilidade está incompleta. A configuração
padrão de mensagens temporárias para toda a conta não é compatível.
