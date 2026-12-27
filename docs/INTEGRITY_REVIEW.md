# Revisão de integridade

Revisão estática dos artefatos de integridade do tree auditado. Os lockfiles e o código da aplicação não são copiados para este repositório. Os hashes abaixo permitem conferir depois se esses arquivos mudaram.

Fonte: working tree de `horizonl/ARTEX` no commit `f9642c1da239964094e757c518d69ff7a81ffd2e`, após as alterações defensivas. `go.sum`, `web/package-lock.json` e `LICENSE` não foram modificados por essas alterações.

## Hashes SHA-256

| Arquivo no tree auditado | SHA-256 | Papel |
| --- | --- | --- |
| `go.sum` | `babf7ca62ae7135bac6580e8018a7ceb6e851489ed9110e5f79b5974f9b57480` | Hash dos módulos Go |
| `web/package-lock.json` | `517c4b6b5dc0fb4dff99cd8bf88cf9217fd359bb550a88a496a31db7254cdeff` | Versão e integrity dos pacotes da interface |
| `skills/api-recon/scripts/package-lock.json` | `01ee23d0129a4097cc00da049eadea0d76574c32311c5f9d31707819180cd761` | Lockfile da skill api-recon |
| `LICENSE` | `0d96a4ff68ad6d4b6f1f30f713b18d5184912ba8dd389f86aa7710db079abcb0` | Texto AGPL-3.0 preservado |

## Módulo pinado

`github.com/Autumn-27/norma` v0.4.3 permanece com hash em `go.sum`:

- `h1:DnmOhJPL6OZSMnCVYO5Ujh4yVINuDarEickVi9jx1hI=`
- `go.mod` hash `h1:BudWrf7iHl96FgHqFr/HwN3mKYmGjJDt+xL2ZHXfFZw=`

## Verificações preservadas no tree auditado

- `selfupdate/stage.go` mantém a comparação com `SHA256SUMS` e o SHA-256 do binário.
- `build.sh` continua gerando `SHA256SUMS` se um pacote for produzido manualmente.
- Essas verificações não autorizam download nem instalação. O self-update permanece desligado.

## Limite

Checksum confirma que o artefato corresponde ao hash registrado. Não confirma autoria, não prova que o upstream removido continua sendo uma fonte confiável e não substitui a política de recusa.
