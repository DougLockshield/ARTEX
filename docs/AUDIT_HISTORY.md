# Histórico da auditoria

Primeira etapa de auditoria estática de Supply Chain Security. A aplicação não foi executada, dependências não foram instaladas e nenhum push foi feito.

## Escopo

- Fonte observada: `https://github.com/horizonl/ARTEX`, branch `english-ui`.
- Commit de base: `f9642c1da239964094e757c518d69ff7a81ffd2e`.
- O repositório não é um fork GitHub do upstream. O campo `parent` estava nulo.
- Upstream histórico `Autumn-27/ARTEX` retornou 404. O usuário GitHub `Autumn-27` ainda existia.
- Imagem `autumn27/artex` retornou 404 no Docker Hub. O usuário Docker `autumn27` ainda existia.
- Módulo `github.com/Autumn-27/norma` v0.4.3 permanecia pinado em `go.sum`.

## Etapas

1. Auditoria estática inicial. O risco principal era confiança pendente no upstream removido: self-update, consulta de release, troca de binário, imagem `latest` e instaladores remotos.
2. Correção defensiva no working tree. Self-update, consulta de versão e troca de binário foram desligados. Instaladores remotos conhecidos e pull automático foram removidos. O upstream não foi substituído por outro repositório.
3. Segunda auditoria estática do working tree. Self-update, consulta de versão, troca de binário, ausência de credencial no working tree e preservação de licença e créditos foram classificados como efetivos. Scripts remotos, instalação em runtime, pull de imagem, consistência da política, Actions e sobras do diff foram classificados como parciais. O comportamento em execução não foi validado, porque nada foi executado.
4. Fechamento dos controles. O gatilho automático do workflow de release foi removido. Controles obrigatórios foram separados dos apenas instrutivos. Riscos residuais e a revisão do histórico foram documentados.
5. Organização deste pacote. Somente componentes defensivos independentes entram no repositório privado.

## Achados que motivaram a defesa

| Criticidade | Achado | Controle posterior |
| --- | --- | --- |
| Alta | Self-update consultava `Autumn-27/artex` e baixava release | Gate em política, API e staging |
| Alta | Bootstrap trocava o executável por `artex.new` | Gate de troca e rollback |
| Alta | Interface consultava atualização a cada carga | Badge removido; cartão só mostra versão local |
| Alta | Compose apontava para `autumn27/artex:${ARTEX_TAG:-latest}` | Imagem local e `pull_policy: never` |
| Alta | `install.sh` canalizava `get.docker.com` para o shell | Instalador remoto removido |
| Alta | `Dockerfile` canalizava NodeSource e instalava Playwright `@latest` | Pipe removido; build recusa `@latest` |
| Média | Workflow de release podia publicar imagem e release | Gatilho de tag removido; publicação desligada |
| Média | Skills instruíam `npm install` e `@latest` | Instrução alterada; o shell do agente não é trava |

Não foi encontrado implante oculto, telemetria própria ou minerador na análise estática.

## O que esta etapa não fez

- Não executou a aplicação, não compilou e não publicou imagem.
- Não restaurou funcionalidade bloqueada.
- Não incluiu o motor de pentest neste repositório.
- Não realizou push.
