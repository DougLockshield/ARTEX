# Lockshield - ARTEX Lab

Documentação e controles defensivos de um laboratório de pesquisa em cibersegurança.

Este repositório registra a primeira etapa de auditoria estática de Supply Chain Security do ARTEX. O motor operacional de pentest não faz parte deste conjunto.

## Objetivos

- Documentar a arquitetura do laboratório.
- Preservar o histórico das alterações.
- Revisar os mecanismos de isolamento.
- Melhorar o hardening do ambiente.
- Proteger credenciais e informações sensíveis.
- Controlar riscos de supply chain.

## Ambiente

- Kali Linux
- Docker
- PostgreSQL 16
- Systemd
- Gateway LLM externo
- Firewall dedicado

## Segurança

Este repositório não armazena credenciais, tokens, bancos de dados, evidências de pentest ou componentes de ataque autônomo.

## Conteúdo desta etapa

| Caminho | Função |
| --- | --- |
| `defense/policy.go` | Política defensiva independente. Todas as flags permanecem desligadas. |
| `defense/README.md` | Controles obrigatórios e controles apenas instrutivos. |
| `defense/EXTERNAL_DEPENDENCIES.md` | Dependências externas e finalidade de cada uma. |
| `defense/HISTORY_REVIEW.md` | Revisão do histórico Git, sem reproduzir valores. |
| `defense/RESIDUAL_RISKS.md` | Riscos que permanecem depois dos controles. |
| `docs/AUDIT_HISTORY.md` | Histórico da auditoria estática. |
| `docs/INTEGRITY_REVIEW.md` | Hashes dos artefatos de integridade do tree auditado. |
| `docs/APPLIED_CONTROLS.md` | Arquivos do tree auditado que receberam controle defensivo. Esses arquivos não são versionados aqui. |
| `docs/hardening.md` | Baseline de hardening do laboratório. |
| `CHANGELOG.md` | Alterações, justificativas e limitações. |
| `LICENSE` | Texto AGPL-3.0 do projeto auditado. |

## Origem auditada

- Repositório observado: `https://github.com/horizonl/ARTEX`
- Branch: `english-ui`
- Commit: `f9642c1da239964094e757c518d69ff7a81ffd2e`
- Upstream histórico: `Autumn-27/ARTEX`, ausente no momento da auditoria
- Licença preservada: GNU Affero General Public License v3.0
- Créditos preservados: autores originais e caminho de módulo `github.com/Autumn-27/artex`

A política não aponta self-update, Compose ou documentação para outro repositório como fonte de atualização.

## Limite

Os arquivos de aplicação do tree auditado (`server/update.go`, `selfupdate/`, `install.sh`, `update.sh`, Compose, `Dockerfile`, workflow e interface) receberam controles no working tree local. Eles permanecem fora deste repositório porque pertencem ao motor operacional. A descrição desses controles está em `docs/APPLIED_CONTROLS.md`.
