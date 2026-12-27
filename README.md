# Lockshield - ARTEX Lab

Documentação e controles defensivos de um laboratório de pesquisa em cibersegurança.

Este repositório registra a primeira etapa de auditoria estática de Supply Chain Security do ARTEX. O motor operacional de pentest não faz parte deste conjunto.

Repositório privado: [https://github.com/DougLockshield/ARTEX](https://github.com/DougLockshield/ARTEX)

Baseline defensivo: `d20e4b1` (`d20e4b11e15da596b2a675ed51bd00e55eb48585`).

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

Self-update e consultas ao upstream permanecem desativados. As verificações de integridade, a licença AGPL-3.0 e os créditos originais permanecem preservados.

## Recomendações de segurança para o laboratório

- Use uma máquina virtual dedicada para o laboratório.
- Isole essa máquina da rede corporativa.
- Restrinja o acesso da máquina virtual à internet.
- Use credenciais exclusivas do laboratório. Não reutilize senhas, tokens ou chaves de outros ambientes.
- Não compartilhe arquivos entre a máquina virtual e o hospedeiro.
- Crie um snapshot da máquina virtual antes de qualquer alteração.
- Monitore as conexões externas originadas no laboratório.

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

## Resumo das alterações de segurança

- Self-update, consulta de versão ao upstream e troca do executável foram desligados na política.
- Instaladores remotos conhecidos (`get.docker.com` e NodeSource) foram removidos do tree auditado.
- Pull automático de imagem foi recusado. A imagem `autumn27/artex` deixou de ser a referência do Compose.
- O workflow de release deixou de disparar por tag. Criação de release e push de imagem ficaram desligados.
- Skills deixaram de instruir instalação flutuante durante a execução.
- A licença AGPL-3.0, os créditos originais, `go.sum`, `web/package-lock.json` e a comparação SHA-256 do self-update foram preservados.
- Este repositório versiona somente o pacote defensivo independente.

O detalhe dos arquivos alterados no tree auditado está em [docs/APPLIED_CONTROLS.md](docs/APPLIED_CONTROLS.md).

## Requisitos para homologação em Linux

Ambiente mínimo para clonar e conferir este pacote defensivo:

- Linux com shell POSIX
- Git
- `sha256sum` ou `shasum -a 256`
- Acesso autenticado ao repositório privado `DougLockshield/ARTEX`

O laboratório de referência também usa Kali Linux, Docker, PostgreSQL 16, systemd, gateway LLM externo e firewall dedicado. Esta etapa de homologação do pacote defensivo confere arquivos, hashes e política. Ela não executa a aplicação, não instala dependências e não publica imagem.

## Clonar o pacote defensivo

O baseline defensivo é `d20e4b1`. O `README.md` desta página de encerramento fica no commit seguinte da branch `main`.

```bash
git clone https://github.com/DougLockshield/ARTEX.git
cd ARTEX
git fetch origin
git log --oneline --decorate -5
git merge-base --is-ancestor d20e4b1 HEAD
```

Para conferir o baseline defensivo no clone que já contém o commit:

```bash
git rev-parse d20e4b1
git checkout d20e4b1
git ls-files
```

A lista esperada contém somente os 13 arquivos deste pacote. Diretórios como `agent/`, `intercept/`, `server/` e `selfupdate/` não fazem parte deste repositório.

## Verificar a integridade dos arquivos

No commit `d20e4b1`, os hashes SHA-256 esperados são:

| Arquivo | SHA-256 |
| --- | --- |
| `.gitignore` | `04bf5cee584bb8bc9f45b4d66c28bcbc0052230b05260d50f07f2409c8f9a279` |
| `CHANGELOG.md` | `041b4d226a6c21963f0ba8f1c1d289e7af2068f8b834b8f59bd5b2b16f69b4d5` |
| `LICENSE` | `0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0` |
| `README.md` | `cb4dfcbf91cfa1060bcd48786624f6a6299bca1060f5c2b27420bef075ad904b` |
| `defense/EXTERNAL_DEPENDENCIES.md` | `12db19f86d3f6eab2357402d01eb4a924049a1cdd38c6e392c923242f0b1b2ce` |
| `defense/HISTORY_REVIEW.md` | `370e1da0e9a266831a9d42f38e1ee0446d1497de933e41c362dedcf1ccf659a1` |
| `defense/README.md` | `c82b6f3fdf4056e3ec073f72cd154d7d4ec6e98dfca65d78cabddc211da4c573` |
| `defense/RESIDUAL_RISKS.md` | `53c5b420bfcf310f89d6e957079f0e9f1798b9a523aad7da1d62c430a3d72b94` |
| `defense/policy.go` | `c3be5d73aef37f02689ddd4c46cfe4ebe03158c32663d2ca8b19bcbb2014c2cf` |
| `docs/APPLIED_CONTROLS.md` | `8ccac46599d4d268fd9a41651bc62e1a737009daed337a0dcc81171f3024cc5f` |
| `docs/AUDIT_HISTORY.md` | `8e109be7b2563c16a6b8381e91a4091cdf9a4bf3941bea701924b52caa3915d1` |
| `docs/INTEGRITY_REVIEW.md` | `b4203f5df9db33694d07a79fc4523a481a8ad9944908084be34a4f6357ff58f6` |
| `docs/hardening.md` | `1bbca87d815359de6e49c62bee7a03cfe7a9fc71b55381419486e0de10392ac3` |

```bash
git checkout d20e4b1
git ls-files | while IFS= read -r file; do
  sha256sum "$file"
done
```

Em macOS, use `shasum -a 256` no lugar de `sha256sum`.

O `README.md` desta página de encerramento foi atualizado depois do baseline. A conferência da tabela acima vale para o conteúdo de `d20e4b1`. O hash de `LICENSE` permanece `0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0`.

Os hashes de `go.sum` e dos lockfiles do tree auditado estão em [docs/INTEGRITY_REVIEW.md](docs/INTEGRITY_REVIEW.md). Checksum confirma integridade. Não confirma autoria.

## Checklist de validação

### Isolamento

- [ ] O clone contém somente os arquivos do pacote defensivo.
- [ ] O motor operacional de pentest não está neste repositório.
- [ ] `docs/hardening.md` mantém containers sem modo privilegiado, root filesystem somente leitura e capabilities removidas.
- [ ] A homologação deste pacote não inicia a aplicação nem o agente.
- [ ] O laboratório roda em máquina virtual dedicada, isolada da rede corporativa.
- [ ] O acesso da máquina virtual à internet está restrito.
- [ ] Não há compartilhamento de arquivos entre a máquina virtual e o hospedeiro.
- [ ] Existe snapshot da máquina virtual anterior às alterações.
- [ ] As conexões externas do laboratório estão sob monitoramento.

### Bloqueio de atualizações externas

- [ ] Em `defense/policy.go`, as seis flags estão `false`.
- [ ] `UpstreamRepo` permanece `Autumn-27/artex` apenas como referência de recusa.
- [ ] `UpstreamImage` permanece `autumn27/artex` apenas como referência de recusa.
- [ ] A documentação não aponta self-update, Compose ou clone para outro repositório como fonte de atualização.
- [ ] [docs/APPLIED_CONTROLS.md](docs/APPLIED_CONTROLS.md) registra self-update, consulta de versão, troca de binário, instaladores remotos, `pull_policy: never` e remoção do gatilho automático de release.

### Proteção de credenciais

- [ ] Não há `.env`, chave privada, token ou arquivo de credencial no clone.
- [ ] [defense/HISTORY_REVIEW.md](defense/HISTORY_REVIEW.md) não reproduz valores de segredo.
- [ ] Este repositório continua sem banco de dados, evidência de pentest ou componente de ataque autônomo.
- [ ] Qualquer senha ou token de homologação permanece fora deste repositório.
- [ ] As credenciais usadas no laboratório são exclusivas desse ambiente.

## Limitações conhecidas

- A aplicação não foi executada. Nenhum controle foi validado em runtime.
- Três flags (`RemoteScriptExecutionEnabled`, `RuntimeDependencyInstallEnabled` e `AutomaticImagePullEnabled`) estão declaradas e não têm chamador Go.
- O executor de shell do pentest não consulta essa política. Skills e avisos de README são instrução.
- `npx playwright test` ainda pode baixar pacote quando o binário local não existe.
- `install.sh` e `update.sh` ainda podem executar `npm ci` e `go build` em instalação ou recompilação local.
- `docker pull` manual, fora do Compose e dos scripts, não é bloqueado pela constante de política.
- O código antigo de self-update permanece no tree auditado. Reativar a flag correspondente reabre esse caminho.
- Checksums confirmam integridade e não confirmam autoria.
- As recomendações de laboratório deste README são orientação operacional. Elas não substituem firewall, snapshot ou monitoramento já implantados no ambiente.

Os riscos restantes estão em [defense/RESIDUAL_RISKS.md](defense/RESIDUAL_RISKS.md). Os controles ainda não validados em execução incluem self-update, consulta de versão, troca de binário, recusa de pull, bloqueio de instaladores remotos e o workflow de release.

## Limite

Os arquivos de aplicação do tree auditado (`server/update.go`, `selfupdate/`, `install.sh`, `update.sh`, Compose, `Dockerfile`, workflow e interface) receberam controles no working tree local. Eles permanecem fora deste repositório porque pertencem ao motor operacional. A descrição desses controles está em `docs/APPLIED_CONTROLS.md`.
