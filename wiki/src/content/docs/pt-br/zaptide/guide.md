---
title: Como usar o ZapTide
description: Conecte uma conta, use as conversas e cuide dos seus dados locais.
---

Para instalar, consulte as [instruções de instalação](https://github.com/luminusOS/zaptide#install).

## Contas e atualizações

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

## Idioma da interface

Por padrão, o ZapTide segue o idioma da área de trabalho. Para escolher outro,
abra as preferências, acesse **Aparência → Idioma** e escolha **English**,
**Español** ou **Português (Brasil)**. Encerre com Ctrl+Q e abra novamente.
Escolha o idioma padrão do sistema para voltar a acompanhar a área de trabalho.
Controles padrão do GTK e diálogos do sistema seguem o idioma da área de trabalho.

Os nomes dos controles nas seções seguintes correspondem à interface em inglês.

## Preferências

Abra o menu principal do ZapTide e escolha **Preferences**. As opções estão
organizadas nas páginas abaixo:

- **Appearance**: escolha tema claro, escuro ou do sistema, paleta personalizada
  e zoom. Também é possível controlar o envio com Enter, fotos dos remetentes,
  dicas de atalhos e a barra lateral translúcida. A transparência depende do
  suporte do compositor.
- **Account**: escolha se os nomes da agenda têm prioridade e se os contatos
  também são salvos no telefone.
- **Notifications**: ative notificações, prévias e som; ajuste o intervalo
  entre sons e os tempos para ficar offline.
- **Storage**: configure downloads automáticos por tipo de anexo, a pasta de
  downloads e a limpeza de mídia antiga.
- **Background**: escolha se o ZapTide continua em execução após fechar a janela.
- **Messaging**: escolha a velocidade padrão de reprodução de mensagens de voz.

As opções de notificação e armazenamento são explicadas nas seções seguintes.

As capturas mostram as páginas de preferências com conversas fictícias ao fundo:

![Preferências de aparência com opções de tema e interface.](../../../../assets/preferences-appearance.png)

![Preferências de conta.](../../../../assets/preferences-account.png)

![Preferências de notificações.](../../../../assets/preferences-notifications.png)

![Preferências de armazenamento com opções de download automático.](../../../../assets/preferences-storage.png)

![Preferências de execução em segundo plano.](../../../../assets/preferences-background.png)

![Preferências de mensagens.](../../../../assets/preferences-messaging.png)

## Mensagens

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

A captura mostra uma conversa fictícia.

A formatação ainda não atingiu os limites necessários de processamento e
memória para mensagens grandes com muita formatação e não está pronta para
lançamento. As compilações privadas de GTK e Pango usadas na investigação não
são dependências compatíveis.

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

## Mídia e downloads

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

## Chamadas

:::caution
Nenhuma chamada de voz ou vídeo com um telefone foi verificada. A qualidade
do áudio, a interoperabilidade do vídeo, o toque na área de trabalho e a
interação com botões de notificação ainda não foram testados. Considere as
chamadas experimentais.
:::

Use o botão de telefone ou câmera em uma conversa individual. Chamadas
recebidas aparecem na janela principal e oferecem Answer e Decline em uma
notificação, inclusive para contas inativas. A tela da chamada tem controles
de microfone e câmera. Você pode navegar pelas conversas e escolher **Return
to call** na barra lateral. A aba Calls e os eventos nas conversas mostram
o histórico, inclusive chamadas sincronizadas do telefone.

Apenas uma chamada pode estar ativa. Uma segunda oferece **Decline** ou
**End and answer**; ignorá-la registra uma chamada perdida. Não há espera
nem resposta de ocupado. Apenas uma chamada em espera é anunciada; uma
terceira apenas toca. Chamadas em grupo não tocam, e encerrar o aplicativo
encerra a chamada.

As chamadas usam servidores de retransmissão do WhatsApp por UDP e o microfone
e alto-falante padrão. Vídeo precisa de câmera, codificador H.264 (`openh264`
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

## Dados e backups

As mensagens em `archive.db` e as credenciais do dispositivo conectado em
`session.db` são criptografadas. Ambos dependem da credencial do arquivo no
chaveiro. Downloads, figurinhas salvas e configurações não são criptografados;
use criptografia de disco para esses arquivos e seus backups.

Fora do Flatpak, a credencial fica em um Secret Service, como GNOME Keyring
ou KWallet. No Flatpak, ela normalmente fica em
`~/.var/app/dev.luminusos.ZapTide/data/keyrings/default.keyring`, criptografada
com um segredo por aplicativo guardado no chaveiro pelo portal de segredos.
Faça backup do arquivo e do chaveiro da área de trabalho. Sem um backend do
portal de segredos, o Flatpak usa diretamente o Secret Service.

Desbloqueie um chaveiro bloqueado ou restaure uma credencial ausente. Não
substitua a chave nem apague o arquivo para contornar um erro. Se a credencial
for perdida permanentemente, remover e reconectar a conta apaga os arquivos
ilegíveis; somente o histórico enviado pelo telefone durante a conexão pode
retornar. Versões antigas não leem `session.db` criptografado; voltar a uma
delas exige reconectar a conta.

O ZapTide mantém dados e credenciais separados de ZapFast, FastsApp e
FastWhatsApp. Conecte-o separadamente. Instalações nativas e Flatpak também
usam diretórios separados e podem exigir conexões separadas.

Prévias de links acessam sites diretamente durante a escrita, sem proxies
ou redirecionamentos. Destinos privados e reservados são bloqueados. Você
pode desativar prévias por conta ou remover uma prévia individual.

Se as configurações do telefone não puderem ser lidas, as conversas salvas
continuam disponíveis com um aviso. Conversas bloqueadas no telefone continuam
ocultas, incluindo suas chamadas e mensagens favoritas. Gerencie os bloqueios
no telefone; o ZapTide não tem código de bloqueio nem forma de contorná-lo.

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

## Listas e outras limitações

Publicações de status, comunidades e administração de grupos não são
compatíveis. Listas personalizadas criadas no telefone identificam conversas
e filtram a lista. No menu de contexto de uma conversa, **Add to List** a
adiciona a uma lista ou a remove de uma lista marcada. O ZapTide confirma
a alteração somente quando sua cópia sincronizada a apresenta. Durante
atualização, indisponibilidade ou falta de conexão, o menu mantém **Add to
list** visível e explica por que não pode ser usado. Canais e transmissões
não podem ser adicionados.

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

Em **Chats**, escolha **Add chats and groups** para pesquisar e selecionar
conversas e grupos disponíveis. A contagem inclui seleções que não aparecem
no seletor. **Done** mantém a seleção no diálogo da lista; **Cancel** descarta
as alterações feitas no seletor. A seleção só é salva ao escolher **Create**
ou **Save** no diálogo da lista. Ao criar uma lista, o ZapTide tenta adicionar
as conversas selecionadas depois da criação.

Escolha o lápis ao lado de uma lista para mudar nome, cor ou conversas. O nome
atual fica selecionado para substituição; a cor atual também fica selecionada
se for uma das oito. Com nome válido e lista disponível, **Save** é habilitado
quando nome, cor ou seleção mudam. O nome e a cor anteriores continuam visíveis
durante a sincronização. Se a lista for o filtro ativo, o filtro mantém as
conversas e mostra o novo nome após a sincronização. Se a lista mudar antes de
o ZapTide enviar a renomeação, feche e reabra o editor para conferir o nome.
Edições simultâneas em outro aparelho ainda podem entrar em conflito; o
ZapTide não reenvia uma renomeação não confirmada.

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

Excluir uma lista a remove dos aparelhos, mas não remove suas conversas ou
grupos. Ela continua visível enquanto a exclusão sincroniza. Se era o filtro
selecionado, a barra lateral volta a **Any list** quando a exclusão aparece
na cópia sincronizada. Se o nome tiver mudado antes do envio da solicitação,
revise-o e confirme novamente.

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

Canais de newsletter são somente leitura. Há atalhos de teclado e rótulos
para leitores de tela, mas a acessibilidade está incompleta. A configuração
padrão de mensagens temporárias para toda a conta não é compatível.
