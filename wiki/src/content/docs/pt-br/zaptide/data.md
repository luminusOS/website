---
title: Dados e backups
description: Proteja seus dados locais.
---

As mensagens em `archive.db` e as credenciais do dispositivo conectado em
`session.db` são criptografadas. Ambos dependem da credencial do arquivo no
chaveiro. Downloads, figurinhas salvas e configurações não são criptografados;
use criptografia de disco para esses arquivos e seus backups.

Fora do Flatpak, a credencial fica em um Secret Service, como GNOME Keyring
ou KWallet. No Flatpak, ela normalmente fica em
`~/.var/app/org.luminusos.ZapTide/data/keyrings/default.keyring`, criptografada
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

## Privacidade de cada conta

Selecione seu avatar acima da lista de conversas e depois a engrenagem ao
lado da conta. No perfil, role até **Privacy**. As alterações valem na hora.

![Seção Privacy do perfil, com opções de confirmação de leitura, aviso de digitação e prévias de links.](../../../../assets/zaptide-privacy-guide.webp)

1. **Send read receipts** avisa os contatos quando você lê as mensagens.
2. **Send typing status** mostra aos contatos quando você está digitando.
3. **Link previews** permite que o ZapTide acesse os sites diretamente
   enquanto você escreve. Desative a opção para a conta ou remova a prévia
   de uma mensagem. O ZapTide bloqueia destinos privados e reservados e
   não usa proxies nem redirecionamentos.

Se as configurações do telefone não puderem ser lidas, as conversas salvas
continuam disponíveis com um aviso. Conversas bloqueadas no telefone continuam
ocultas, incluindo suas chamadas e mensagens favoritas. Gerencie os bloqueios
no telefone; o ZapTide não tem código de bloqueio nem forma de contorná-lo.
