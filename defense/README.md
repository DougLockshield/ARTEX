# Controles defensivos de supply chain

Esta documentação descreve os mecanismos de proteção da cadeia de fornecimento implementados na ARTEX — Lockshield Edition.

## Escopo

Os controles concentram-se nos processos de instalação, atualização, distribuição e integridade da aplicação. Não constituem um mecanismo de isolamento ou restrição integral das funcionalidades executadas em runtime.

## Controles efetivos

Os controles abaixo são aplicados diretamente pelo código ou pelos scripts, independentemente dos avisos apresentados ao operador.

| Controle | Implementação | Comportamento |
| --- | --- | --- |
| Self-update | `defense/policy.go`, `server/update.go`, `selfupdate/stage.go` | Atualização automática desativada. |
| Consulta ao upstream | `defense/policy.go`, `server/update.go` | Retorna informações da versão local sem consultar o upstream original. |
| Substituição do executável | `defense/policy.go`, `selfupdate/bootstrap.go`, `server/update.go` | Substituição automática do binário e rollback desativados. |
| Instaladores remotos | `install.sh`, `Dockerfile` | Instaladores remotos conhecidos foram removidos. O Node.js é obtido de fonte oficial com verificação SHA-256. |
| Pull automático de imagens | `docker-compose.yml`, `install.sh`, `update.sh` | Pull automático desativado. A configuração utiliza a imagem construída localmente. |
| Compose de benchmark | `docker-compose.bench.yml` | Pull automático desativado. O `Dockerfile.bench` não está presente no repositório atual. |
| Publicação automática | `.github/workflows/release.yml` | Publicação automática de releases e imagens desativada. |

## Controles declarativos

Os itens abaixo representam políticas ou orientações que não possuem aplicação integral em todos os fluxos de execução.

| Política | Estado |
| --- | --- |
| `RemoteScriptExecutionEnabled` | Declarativa, sem aplicação global no runtime. |
| `RuntimeDependencyInstallEnabled` | Declarativa, sem aplicação global no runtime. |
| `AutomaticImagePullEnabled` | Declarativa. A proteção efetiva é aplicada pelas configurações e pelos scripts controlados. |
| `ErrRemoteScriptDisabled`, `ErrRuntimeInstallDisabled` e `ErrImagePullDisabled` | Erros declarados, sem utilização nos fluxos atuais. |
| Avisos e instruções das skills | Orientações de uso, sem garantia de bloqueio técnico. |

A existência dessas políticas não deve ser interpretada como garantia de isolamento ou impedimento universal de execução.

## Integridade

Os mecanismos de verificação de integridade existentes foram preservados:

- Verificação SHA-256 em `selfupdate/stage.go`.
- Arquivos de dependências `go.sum` e `web/package-lock.json`.
- Geração de `SHA256SUMS` pelo `build.sh`, quando aplicável.

Esses mecanismos não reativam nem autorizam processos automáticos de download ou instalação.

## Limitações

Esta política:

- Não constitui um sandbox de execução.
- Não substitui o isolamento do ambiente.
- Não garante o controle de ações realizadas fora dos fluxos protegidos.
- Não estabelece proteção integral contra todos os riscos de supply chain.
- Não modifica a licença ou os créditos dos autores originais.

## Documentação complementar

- [Inventário de dependências](EXTERNAL_DEPENDENCIES.md)
- [Revisão do histórico](HISTORY_REVIEW.md)
- [Riscos residuais](RESIDUAL_RISKS.md)

---

**ARTEX — Lockshield Edition** | Douglas Lockshield
