# Controles aplicados no tree auditado

Estes arquivos receberam alteração defensiva. O código da aplicação agora também está neste repositório para instalação em laboratório. Self-update, consulta ao upstream e troca automática do executável permanecem desligados.

| Arquivo | Controle |
| --- | --- |
| `defense/policy.go` | Flags desligadas. Versionado neste repositório. |
| `server/update.go` | Consulta de versão, apply e rollback recusam quando a política está desligada. |
| `selfupdate/stage.go` | Staging retorna antes da rede. Comparação SHA-256 preservada. |
| `selfupdate/bootstrap.go` | Inicialização não troca o executável e o rollback é recusado. |
| `web/src/app/(main)/_components/update-badge.tsx` | Badge não renderiza e não consulta atualização. |
| `web/src/app/(main)/_components/main-content.tsx` | Badge deixa de ser montado. |
| `web/src/app/(main)/system/settings/_components/update-card.tsx` | Mostra versão local. Botão de atualização desabilitado. |
| `install.sh` | Não executa instalador remoto do Docker. Compose e `docker run` usam `--pull never`. |
| `update.sh` | `git pull` desligado. Caminho Docker recusa pull. |
| `docker-compose.yml` | `artex:local` e `pull_policy: never`. |
| `docker-compose.bench.yml` | `pull_policy: never`. |
| `Dockerfile` | Sem pipe do NodeSource. Node 20.20.2 com SHA-256. Playwright em versão fixa. |
| `.github/workflows/release.yml` | Somente `workflow_dispatch`. Release e push de imagem desligados. |
| `.env.example` | `ARTEX_TAG` comentado como não usado. |
| `skills/playwright-cli/SKILL.md` | Deixa de instruir instalação `@latest`. |
| `skills/playwright-cli/references/test-generation.md` | Mesma restrição. |
| `skills/api-recon/SKILL.md` | Pede para não instalar pacote durante a execução. |
| `skills/api-recon/reference.md` | Mesma restrição. |
| `README.md` do tree auditado | Aviso defensivo. Comandos de clone e release do upstream comentados. Licença e créditos mantidos. |

## Aplicação

Obrigatórios no tree auditado: self-update, consulta de versão, troca de binário, remoção dos dois instaladores remotos conhecidos, `pull_policy: never` e remoção do gatilho automático de release.

Apenas instrutivos: flags sem chamador Go, avisos de README e textos das skills. O executor de shell do pentest não é ponto de aplicação desta política.
