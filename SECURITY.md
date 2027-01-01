# Política de segurança

Este documento descreve como comunicar vulnerabilidades da ARTEX — Lockshield Edition.

## Escopo

A política cobre o código, a documentação e os controles defensivos publicados neste repositório.

Ficam fora deste canal:

- testes contra sistemas de terceiros;
- pedidos de exploração, payload ou procedimento ofensivo;
- falhas de serviços externos usados pelo operador, como provedores de modelo, GitHub ou registros de pacotes, salvo quando o defeito estiver no código desta edição.

## Como comunicar

Não abra issue pública, pull request público ou discussão pública para relatar uma vulnerabilidade.

Envie o relato de forma privada ao mantenedor desta edição, Douglas Lockshield, pelo canal privado disponível no repositório. Quando o repositório estiver público, prefira o relato privado de vulnerabilidade do GitHub, em **Security → Report a vulnerability**.

Inclua, na medida do possível:

- descrição objetiva do problema;
- impacto observado;
- versão, commit ou branch afetados;
- passos de reprodução em ambiente autorizado e isolado;
- evidência mínima, sem credenciais reais, dados pessoais ou dados de terceiros.

Não envie senhas, tokens, chaves privadas, dumps de banco ou tráfego de laboratório.

## O que esperar

- Confirmação de recebimento quando o canal privado estiver disponível.
- Avaliação do relato e, se confirmado, correção no repositório `DougLockshield/ARTEX`.
- Comunicação posterior sobre o estado da correção, sem divulgação antecipada de detalhes exploráveis.

As atualizações futuras desta edição, inclusive correções de segurança, serão mantidas em `DougLockshield/ARTEX`. O operador aplica cada correção pelo Git, depois de revisar o commit. Self-update e consulta de versão ao upstream original permanecem desativados.

Esta edição não opera um programa de recompensa.

## Uso autorizado durante a pesquisa

A reprodução deve ocorrer somente em instalação própria, isolada e autorizada. Não teste a vulnerabilidade em sistemas de terceiros, em produção alheia ou fora de um escopo escrito.

## Controles já aplicados

Self-update, consulta de versão ao upstream original, troca automática do executável, instaladores remotos conhecidos, pull automático de imagem e publicação automática de release permanecem desativados. A atualização desta edição é manual, pelo Git, a partir de `DougLockshield/ARTEX`. Relatos sobre esses controles são bem-vindos quando mostrarem que a recusa deixou de valer.

Detalhes: [defense/README.md](defense/README.md).
