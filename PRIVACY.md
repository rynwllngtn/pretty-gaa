# Política de Privacidade

**Última atualização:** 28 de dezembro de 2026

## Introdução

Esta política descreve como a extensão **PrettyGaa** trata informações durante o uso no navegador.  
O PrettyGaa é um projeto independente e de código aberto, sem vínculo oficial com a UFRN ou com as instituições que utilizam o SIGAA, com a finalidade única de modernizar a interface do sistema em desktop e mobile.

## Dados e armazenamento

- **Coleta e transmissão:** a extensão **não coleta, não envia e não armazena em servidores externos** nenhum dado pessoal, credencial, informação acadêmica, histórico ou métrica de uso.
- **Leitura em memória:** o conteúdo das telas suportadas (identificação, vínculo, turmas, notas, frequência, participantes, horários e avisos de `#painel-erros`) é lido apenas localmente para montar o novo layout. Usuário e senha digitados no login são repassados diretamente ao formulário original do SIGAA.

Apenas os itens abaixo são gravados localmente no navegador:

| Chave             | Local                   | Finalidade                                                              |
|-------------------|-------------------------|-------------------------------------------------------------------------|
| `enabled`         | `browser.storage.local` | Lembrar se a interface modernizada está ativada ou desativada no popup. |
| `dismissed-alert` | `sessionStorage` da aba | Evitar reabrir o mesmo aviso de `#painel-erros` ao atualizar a página.  |

## Permissões

| Permissão              | Finalidade                                                                |
|------------------------|---------------------------------------------------------------------------|
| `storage`              | Salvar localmente a preferência `enabled`.                                |
| `activeTab`            | Recarregar a aba ativa ao ativar ou desativar a extensão pelo popup.      |
| `*://*.edu.br/sigaa/*` | Ler o HTML original do SIGAA e aplicar a nova interface em um Shadow DOM. |

A extensão não executa código remoto e não solicita acesso a histórico, cookies ou downloads.

## Compartilhamento e Uso Limitado

Nenhum dado é vendido ou compartilhado com terceiros, e não há anúncios, analytics ou rastreamento.  
O uso de qualquer informação segue a [Política de Dados do Usuário da Chrome Web Store](https://developer.chrome.com/docs/webstore/program-policies/user-data/#limited-use), incluindo os requisitos de **Uso Limitado**.

## Segurança

Por não possuir servidor próprio nem realizar requisições externas, todas as informações permanecem no navegador do usuário, sob a mesma conexão e sessão do próprio SIGAA.

## Controle dos dados

- Você pode desativar a interface modernizada a qualquer momento pelo popup da extensão.
- Desinstalar a extensão remove a preferência salva em `browser.storage.local`.
- Fechar a aba ou limpar os dados do site do SIGAA remove a chave `dismissed-alert` do `sessionStorage`.

## Alterações

Esta política pode ser atualizada caso o funcionamento da extensão mude. Qualquer alteração será publicada nesta página com atualização da data no topo.

## Contato

Em caso de dúvidas ou relatos, abra uma issue em [github.com/rynwllngtn/pretty-gaa/issues](https://github.com/rynwllngtn/pretty-gaa/issues).