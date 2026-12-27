# Limitações de segurança restantes

Estes riscos permanecem depois dos controles defensivos deste tree.

## Não aplicados pelo runtime de pentest

O agente pode executar shell. As flags `RemoteScriptExecutionEnabled` e `RuntimeDependencyInstallEnabled` não são consultadas por esse executor. Uma skill ou o modelo ainda pode pedir `curl`, `npx` ou `npm install`. A defesa atual, nesse ponto, é instrução.

`npx playwright test`, nas referências da skill Playwright, pode baixar pacote quando o binário local não existe.

## Downloads fora do self-update

- `install.sh` e `update.sh` ainda podem executar `npm ci` e `go build` na instalação ou recompilação local. Isso baixa dependências pelos locks existentes; não é atualização automática do upstream.
- O `Dockerfile` parte de `python:3.12-slim-bookworm`, baixa o tarball oficial do Node 20.20.2, confere o SHA-256 e instala Playwright em versão fixa. Esse build ainda usa a rede para obter esses artefatos pinados.
- `docker pull` manual, fora do Compose e dos scripts, não é bloqueado pela constante `AutomaticImagePullEnabled`.

## Código antigo ainda presente

`selfupdate/github.go` ainda contém a URL de release de `Autumn-27/artex` e a função `FetchLatest`. Os gates impedem a chamada no fluxo atual. Reativar a flag correspondente reabre esse caminho, porque o código não foi removido.

`update.sh` ainda pode recompilar e sobrescrever `./artex` na opção local. Isso é ação manual do operador.

## Release

O workflow não dispara mais por tag. O arquivo ainda descreve build, smoke test e login no Docker Hub. Sem gatilho automático e sem `workflow_dispatch` utilizável para publicar, ele não deve rodar sozinho. Uma edição futura do gatilho volta a torná-lo disparável.

## Imagem e benchmark

`docker-compose.yml` constrói `artex:local` neste repositório e exige `postgres:16-alpine` já presente. `docker-compose.bench.yml` aponta para `Dockerfile.bench`, que não está neste tree. Esse compose não produz a imagem de benchmark enquanto o Dockerfile correspondente estiver ausente.

## Histórico e ambiente

A revisão do histórico não encontrou credencial de produção nos padrões procurados. Scripts de i18n ainda trazem caminho absoluto de outra máquina. Isso não autentica ninguém, mas revela ambiente de desenvolvimento.

## Integridade

`go.sum`, `web/package-lock.json` e a verificação SHA-256 do self-update continuam no repositório. Checksum confirma integridade do artefato. Não confirma autoria, e o self-update permanece desligado.
