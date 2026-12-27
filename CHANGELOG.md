# Changelog defensivo

Registro das alterações de Supply Chain Security desta etapa. O `CHANGELOG.md` do produto ARTEX não é este arquivo e não é versionado aqui.

## 2026-12-27 — Repositório instalável para laboratório

### Adicionado

- Código da aplicação necessário para instalação local ou Docker a partir deste repositório.
- README com o passo a passo de instalação e as recomendações de segurança do laboratório.

### Ajustado

- O `Dockerfile` instala Node 20.20.2 com SHA-256 oficial e Playwright em versões fixas.
- O Compose constrói `artex:local` a partir deste repositório e continua sem pull da imagem upstream.
- `install.sh` gera o binário local e a imagem `artex:local` antes de subir o stack.

Justificativa: permitir validar a aplicação em outro laboratório sem reativar self-update, consulta ao upstream ou pull de `autumn27/artex`.

Limitação: o build Docker ainda baixa Node, pacotes npm pinados e o Chromium do Playwright. Postgres e a imagem base Python precisam ser obtidos pelo operador. A aplicação continua sem validação de runtime nesta etapa.

## 2026-12-27 — Encerramento da primeira etapa de auditoria estática

### Adicionado

- Pacote defensivo independente para o repositório privado `DougLockshield/ARTEX`.
- Documentação dos controles, revisão de integridade, histórico da auditoria, riscos residuais e política defensiva.
- Inventário de dependências externas e revisão do histórico Git sem reproduzir valores.

Justificativa: versionar somente o material defensivo, separado do motor operacional de pentest.

Limitação: este commit não publica o tree auditado e não aplica os gates no código do produto. A aplicação dos gates permanece no working tree local do clone `horizonl/ARTEX`, commit `f9642c1da239964094e757c518d69ff7a81ffd2e`.

### Controles aplicados no tree auditado, fora deste repositório

- Self-update desligado. `/api/update/apply` responde 403 e o staging retorna antes da rede.
- Consulta de versão ao upstream desligada. `/api/update/check` devolve só a versão local.
- Troca e rollback do executável desligados.
- Badge de atualização removido da interface. O cartão de atualização mostra só a versão local.
- `install.sh` deixa de executar o instalador remoto do Docker.
- `update.sh` deixa de fazer `git pull` e recusa `docker compose pull`.
- Compose principal usa `artex:local` e `pull_policy: never`. A imagem `autumn27/artex` deixa de ser referenciada.
- Compose de benchmark também usa `pull_policy: never`.
- `Dockerfile` deixa de canalizar o instalador do NodeSource e recusa Playwright `@latest`.
- Workflow de release deixa de disparar por tag. Permissão de conteúdo fica somente leitura. Criação de release e push de imagem ficam desligados.
- Skills de Playwright e api-recon deixam de instruir instalação flutuante durante a execução.

Justificativa: impedir atualização não autorizada, troca de binário e obtenção automática de código externo não confiável, sem redirecionar o upstream para outro repositório.

Limitação: três flags (`RemoteScriptExecutionEnabled`, `RuntimeDependencyInstallEnabled`, `AutomaticImagePullEnabled`) estão declaradas e não têm chamador Go. O executor de shell do pentest não consulta essas flags. Checksums confirmam integridade e não confirmam autoria.

### Preservado

- Licença AGPL-3.0 e créditos dos autores originais.
- `go.sum`, `web/package-lock.json` e a comparação SHA-256 do self-update.
- Caminho de módulo `github.com/Autumn-27/artex` e o nome histórico `Autumn-27/artex`, registrados apenas para recusa.

### Fora do escopo deste registro

- Push, publicação de imagem, build e execução da aplicação.
- Restauração de funcionalidade bloqueada.
- Inclusão do motor operacional de pentest neste repositório.
