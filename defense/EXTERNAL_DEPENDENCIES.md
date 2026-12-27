# Dependências externas identificadas

Inventário estático. Nenhuma destas entradas foi instalada ou executada nesta etapa.

O caminho de módulo `github.com/Autumn-27/artex` e os créditos a `Autumn-27` foram mantidos. Esta lista não redireciona essas referências para outro repositório.

## Código e módulos

| Dependência | Origem declarada | Finalidade |
| --- | --- | --- |
| `github.com/Autumn-27/norma` v0.4.3 | Módulo Go, pinado em `go.mod` e `go.sum` | SDK de agente: LLM, ferramentas, permissão, harness e transcript. |
| Demais módulos em `go.mod` / `go.sum` | `proxy.golang.org` / repositórios dos autores, com hash em `go.sum` | JWT, PostgreSQL (`pgx`), proxy MITM, DNS (`dnsx`), compressão, SQLite. |
| Pacotes de `web/package.json` | `registry.npmjs.org`, resolvidos em `web/package-lock.json` | Interface Next.js. O lockfile é a referência de versão e integrity. |
| `puppeteer-core` em `skills/api-recon/scripts` | npm, com lockfile próprio | Coleta de rotas no navegador da skill api-recon. A skill não deve instalar isso durante a execução. |

## Imagens e instaladores

| Dependência | Origem declarada | Finalidade | Controle atual |
| --- | --- | --- | --- |
| `autumn27/artex` | Docker Hub do upstream | Imagem de execução citada pelo Compose original | Removida do Compose. Pull automático desligado. |
| `postgres:16-alpine` | Docker Hub oficial | Banco PostgreSQL do Compose | Continua declarada, com `pull_policy: never`. Não há download automático. |
| `python:3.12-slim-bookworm` | Docker Hub oficial | Base do `Dockerfile` | O operador obtém essa imagem antes do build. O Compose não faz pull automático. |
| `node-v20.20.2-linux-*.tar.xz` | `nodejs.org` | Node 20 na imagem, com SHA-256 oficial | Download do tarball pinado. Sem script remoto canalizado para o shell. |
| `https://get.docker.com` | Script remoto da Docker | Instalação automática do Docker em `install.sh` | Execução removida. O script local exige Docker já instalado. |
| `https://deb.nodesource.com/setup_20.x` | Script remoto do NodeSource | Instalar Node 20 na imagem | Execução removida. O `Dockerfile` não canaliza script remoto para o shell. |
| `@playwright/mcp@0.0.88`, `@playwright/cli@0.1.27`, `playwright@1.66.1` | npm | Navegador e CLI dentro da imagem | Versões fixas. `@latest` continua recusado. |

## Serviços chamados em tempo de execução

Estes destinos dependem de configuração do operador ou do escopo do teste. Não são atualização do produto.

| Destino | Finalidade |
| --- | --- |
| Endpoint de LLM configurado (Anthropic, OpenAI ou `ARTEX_LLM_BASE_URL`) | Inferência do agente. |
| Resolvedores DNS padrão do `dnsx` | Resolução de ativos durante o enriquecimento. |
| Alvos dentro do escopo autorizado | Sondas HTTP e tráfego do teste. |
| MCP, webhook, Telegram, DingTalk, Feishu, e-mail, ScopeSentry | Integrações opcionais configuradas na interface. |
| `api.github.com/repos/Autumn-27/artex` | Consulta de versão e download de release do self-update. O código da URL permanece em `selfupdate/github.go`; o gate em `server/update.go` impede a chamada. |

## Integridade já presente

| Artefato | O que verifica |
| --- | --- |
| `go.sum` | Hash dos módulos Go, inclusive `norma` v0.4.3. |
| `web/package-lock.json` | Versão resolvida e integrity dos pacotes npm da interface. |
| `selfupdate` + `SHA256SUMS` | Integridade do zip de release, se um dia o download for reativado. O checksum sozinho não prova autoria. |
