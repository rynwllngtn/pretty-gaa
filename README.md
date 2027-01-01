# PrettyGaa

![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=for-the-badge&logo=typescript&logoColor=white)
![Vue.js](https://img.shields.io/badge/Vue.js-4FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white)
![WXT](https://img.shields.io/badge/WXT-26A269?style=for-the-badge&logo=wxt&logoColor=white)
![Versão](https://img.shields.io/github/v/release/rynwllngtn/pretty-gaa?label=Vers%C3%A3o&style=for-the-badge&color=success)

O PrettyGaa é uma extensão de navegador feita para deixar o **SIGAA** mais agradável e fácil de usar tanto no computador quanto no celular.  
Quem usa o sistema todo dia conhece bem o visual antigo e o quanto ele aperta em telas menores. A ideia aqui é modernizar essa experiência sem quebrar nada do que já funciona por baixo.

Hoje o projeto é testado com base no SIGAA da **UFCG**, mas foi pensado para poder funcionar também em outras instituições que usam o sistema.

> [!important]
> O PrettyGaa é um projeto independente e de código aberto, sem vínculo oficial com a UFRN ou com as instituições que utilizam o SIGAA.

## O que ele faz

A extensão reorganiza as principais áreas do dia a dia (como **Login**, **Portal do Discente**, **Turma Virtual** e **Relatórios**) e exibe os avisos e erros do sistema em um modal mais claro. No celular, as barras laterais viram menus recolhíveis e os relatórios ganham formato de cards para evitar rolagem lateral.

Pelo ícone da extensão na barra do navegador também dá para ligar ou desligar a nova interface quando quiser. Páginas que ainda não têm tela própria continuam abrindo normalmente no layout original do SIGAA.

## Instalação

### Pelas lojas
O PrettyGaa é totalmente gratuito, com instalação em um clique e atualizações automáticas:

| Navegador | Link |
| --- | --- |
| Chromium (Chrome, Edge, Brave...) | [Chrome Web Store](https://chromewebstore.google.com/detail/prettygaa/mmigphepnhjcpimhdbbomiipihpbbdlf) |
| Firefox (desktop e Android) | [Firefox Add-ons](https://addons.mozilla.org/pt-BR/firefox/addon/prettygaa/) |

### Instalação manual
Baixe o `.zip` da [última Release](https://github.com/rynwllngtn/pretty-gaa/releases/latest) e extraia em uma pasta fixa (se mover ou apagar depois, a extensão para de funcionar).

#### Chromium (Chrome, Edge, Brave...)
1. Abra `chrome://extensions`, `edge://extensions` ou `brave://extensions`.
2. Ative o **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação** e escolha a pasta que contém o `manifest.json`.
4. Recarregue (F5) as abas do SIGAA que já estavam abertas.

#### Firefox
1. Abra `about:debugging#/runtime/this-firefox`.
2. Clique em **Carregar extensão temporária**.
3. Selecione o `manifest.json` dentro da pasta extraída.
4. Recarregue (F5) as abas do SIGAA que já estavam abertas.

> [!NOTE]
> No Firefox, extensões carregadas por `about:debugging` são temporárias e removidas ao fechar o navegador.

## Como funciona

O PrettyGaa lê o conteúdo do DOM do SIGAA e monta uma interface nova dentro de um Shadow DOM.  
O DOM original continua oculto na página, mantendo formulários, sessões, links e ações do JSF funcionando do jeito esperado.

| Pasta | Papel no projeto |
| --- | --- |
| `public/` | Arquivos estáticos, como os ícones da extensão. |
| `src/core/` | Utilitários base, detecção de telas e configurações. |
| `src/components/` | Componentes compartilhados entre as telas. |
| `src/entrypoints/` | Pontos de entrada do content script e do popup. |
| `src/screens/` | Telas e parsers de cada área do SIGAA. |
| `src/styles/` | Tokens de cores compartilhados. |

## Desenvolvimento

O projeto é construído com **WXT**, **Vue 3** e **TypeScript**, tendo **Node.js** e **npm** como pré-requisitos. Depois de clonar o repositório, instale as dependências:

```bash
npm install
```

### Rodando localmente
Sobe o WXT em modo de desenvolvimento com recarga automática a partir de `.output/chrome-mv3-dev/` ou `.output/firefox-mv2-dev/`:

```bash
npm run dev   # npm run dev:firefox
```

### Build e validação
Roda a checagem de tipos, gera os builds finais em `.output/` ou empacota os `.zip` prontos para publicação:

```bash
npm run compile
npm run build   # npm run build:firefox
npm run zip     # npm run zip:firefox
```

Para validar comportamentos de `document_start` (como o cloak inicial), teste sempre pelo build, pois no modo `dev` o content script é registrado dinamicamente.

> [!NOTE]
> As telas internas exigem autenticação em uma conta real do SIGAA, então ainda não há suite automatizada nem ambiente com dados simulados no repositório.

## Privacidade

Todo o funcionamento da extensão acontece localmente no seu navegador. As únicas permissões pedidas são `storage`, `activeTab` e acesso às URLs do SIGAA.  
A política completa está em [PRIVACY.md](PRIVACY.md).

## Licença

O nome SIGAA e as demais marcas citadas pertencem aos seus respectivos donos.  
Extensão distribuída sob a [Licença MIT](LICENSE).