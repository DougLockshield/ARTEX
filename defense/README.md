# Controles defensivos de supply chain

Este diretório concentra a política de supply chain. Os componentes de pentest (`agent`, `intercept`, `traffic`, `enrich`, `guard`) não são o ponto de aplicação desta política.

## Controles obrigatórios

Estes controles recusam a ação no código ou no script. Não dependem de o operador ler um aviso.

| Controle | Aplicação efetiva | Efeito |
| --- | --- | --- |
| Self-update | `defense/policy.go` (`SelfUpdateEnabled`), `server/update.go`, `selfupdate/stage.go` | `/api/update/apply` responde 403 e `Stage` retorna antes da rede. |
| Consulta de versão ao upstream | `defense/policy.go` (`UpstreamVersionCheckEnabled`), `server/update.go` | `/api/update/check` devolve só a versão local e não chama `FetchLatest`. |
| Troca do executável | `defense/policy.go` (`BinaryReplacementEnabled`), `selfupdate/bootstrap.go`, `server/update.go` | A inicialização não aplica `artex.new` e o rollback responde 403. |
| Script remoto de instalação | `install.sh`, `Dockerfile` | `install.sh` não executa `get.docker.com`. O `Dockerfile` não executa o instalador do NodeSource. Node entra por tarball oficial com SHA-256. |
| Pull automático no Compose principal | `docker-compose.yml`, `install.sh`, `update.sh` | `pull_policy: never`. O Compose constrói `artex:local` neste repositório. `update.sh` recusa `docker compose pull`. A imagem `autumn27/artex` não é referenciada. |
| Pull automático no Compose de benchmark | `docker-compose.bench.yml` | `pull_policy: never`. O arquivo ainda declara build; `Dockerfile.bench` não está neste tree. |
| Disparo automático do release | `.github/workflows/release.yml` | O gatilho `push` de tag `v*` foi removido. O workflow não cria GitHub Release e não publica imagem. |

## Controles apenas declarados ou instrutivos

Estes itens estão escritos como política ou instrução. Eles não bloqueiam a ação sozinhos.

| Item | Por que não é aplicação efetiva |
| --- | --- |
| `RemoteScriptExecutionEnabled` | A constante existe em `defense/policy.go` e não tem chamador Go. O bloqueio real está só na remoção dos dois instaladores conhecidos. O executor de comandos do pentest não consulta essa flag. |
| `RuntimeDependencyInstallEnabled` | Sem chamador Go. As skills de Playwright e api-recon pedem para não instalar pacote durante a execução. O agente ainda pode executar shell. |
| `AutomaticImagePullEnabled` | Sem chamador Go. O Compose e os scripts aplicam a recusa por conta própria. Um `docker pull` manual fora desses arquivos não é impedido por esta constante. |
| `ErrRemoteScriptDisabled`, `ErrRuntimeInstallDisabled`, `ErrImagePullDisabled` | Erros declarados e não retornados por nenhum caminho atual. |
| Avisos do README e textos das skills | Orientam o operador e o agente. Não são uma trava de execução. |

## Integridade preservada

- `selfupdate/stage.go` mantém a comparação com `SHA256SUMS` e o SHA-256 do binário.
- `go.sum` e `web/package-lock.json` não foram alterados.
- `build.sh` continua gerando `SHA256SUMS` se um pacote for produzido manualmente.

Essas verificações não autorizam download nem instalação.

## O que esta política não faz

- Não aponta self-update, Compose ou README para outro repositório.
- Não altera a licença AGPL-3.0 nem os créditos dos autores originais.
- Não impede um operador de baixar imagem, clonar ou instalar pacote fora dos scripts controlados.

Inventário de dependências: [EXTERNAL_DEPENDENCIES.md](EXTERNAL_DEPENDENCIES.md).
Revisão do histórico: [HISTORY_REVIEW.md](HISTORY_REVIEW.md).
Limitações restantes: [RESIDUAL_RISKS.md](RESIDUAL_RISKS.md).
