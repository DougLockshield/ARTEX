# Inventário de dependências externas

Este documento trás as dependências externas identificadas na ARTEX, suas origens, finalidades e mecanismos de controle.

## Dependências de código

| Dependência | Origem | Finalidade |
| --- | --- | --- |
| `github.com/Autumn-27/norma` v0.4.3 | Módulo Go registrado em `go.mod` e `go.sum` | SDK utilizado pelo motor da aplicação. |
| Módulos Go | Repositórios dos autores e `proxy.golang.org` | Autenticação, banco de dados, comunicação de rede, compressão e demais componentes do backend. |
| Dependências JavaScript | `registry.npmjs.org` | Interface web baseada em Next.js, com versões registradas em `web/package-lock.json`. |
| `puppeteer-core` | npm, com lockfile próprio | Componente de automação de navegador. |

## Imagens e instaladores

| Componente | Origem | Estado |
| --- | --- | --- |
| `autumn27/artex` | Docker Hub do projeto original | Removido das configurações de execução desta edição. |
| `postgres:16-alpine` | Docker Hub | Mantido no Compose com pull automático desativado. |
| `python:3.12-slim-bookworm` | Docker Hub | Imagem base declarada no Dockerfile. |
| Node.js v20.20.2 | `nodejs.org` | Versão fixa, com verificação SHA-256. |
| Instalador remoto do Docker | `get.docker.com` | Execução removida. |
| Instalador remoto do NodeSource | `deb.nodesource.com` | Execução removida. |
| `@playwright/mcp@0.0.88` | npm | Versão fixa. |
| `@playwright/cli@0.1.27` | npm | Versão fixa. |
| `playwright@1.66.1` | npm | Versão fixa. |

## Serviços externos

A comunicação com serviços externos depende da configuração e do ambiente de execução.

| Serviço | Finalidade |
| --- | --- |
| Provedores de IA | Inferência por meio de provedores configurados pelo operador. |
| Resolvedores DNS | Resolução de nomes e ativos. |
| Ativos autorizados | Comunicação com sistemas pertencentes ao escopo permitido. |
| Integrações opcionais | Comunicação com serviços externos, quando configurados. |
| API do GitHub do projeto original | Referência histórica mantida no código. A consulta automática ao upstream permanece desativada. |

A presença de uma referência externa não significa que a comunicação com esse destino esteja habilitada.

## Integridade das dependências

| Artefato | Finalidade |
| --- | --- |
| `go.mod` | Declaração das dependências e versões dos módulos Go. |
| `go.sum` | Verificação dos hashes dos módulos Go. |
| `web/package-lock.json` | Registro das versões resolvidas e verificações de integridade dos pacotes npm. |
| `SHA256SUMS` | Verificação de integridade dos artefatos gerados. |

A verificação por hash permite identificar alterações no conteúdo, mas não comprova, isoladamente, a autoria ou a confiabilidade de um componente.

## Procedência e licenciamento

O caminho de módulo `github.com/Autumn-27/artex` e os créditos dos autores originais permanecem preservados.

As dependências de terceiros estão sujeitas às suas respectivas licenças. A revisão de procedência e licenciamento deve considerar as versões efetivamente utilizadas pelo projeto.

## Controles defensivos

Consulte os [controles defensivos de supply chain](README.md) para informações sobre os mecanismos de atualização, instalação e distribuição desativados nesta edição.

---

**ARTEX — Lockshield Edition** | Douglas Lockshield
