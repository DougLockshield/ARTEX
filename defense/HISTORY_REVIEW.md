# Revisão do histórico Git

Revisão estática do histórico disponível neste clone. Nenhum valor de credencial é reproduzido aqui.

## Escopo

- Remoto consultado: `origin`, após `git fetch --all --tags`.
- Referências encontradas: apenas `english-ui`.
- Commits percorridos: 463.
- O working tree atual não faz parte desta contagem de histórico, salvo quando o mesmo arquivo ainda existe.

## O que foi procurado

- Arquivos com nome de segredo: `.env`, `.pem`, `.key`, `id_rsa`, `id_ed25519`, `credentials`, `secret`.
- Chave privada, token GitHub, chave de acesso AWS, token Slack, chave Anthropic, chave no formato `sk-`, cabeçalho Bearer longo.
- Atribuições de `password`, `token`, `secret` e `api_key` com literal longo.

## Resultado

- Nenhum arquivo com nome de segredo apareceu no histórico.
- Nenhuma chave privada, token GitHub, chave AWS, token Slack, chave Anthropic, chave `sk-` longa ou Bearer longo foi encontrado.
- `bench/seed.sh` e `bench/seed_v2.sh` existiram no histórico e não estão no working tree atual. Esses scripts atribuem um token curto de benchmark. O valor não é reproduzido. O comprimento observado é curto e não corresponde aos formatos de chave acima.
- `notify/redact_test.go` contém um token de teste usado para verificar redação. Não é uma credencial de produção.
- `.env.example` contém um placeholder de senha do PostgreSQL, não um segredo real.
- Os scripts em `scripts/i18n/` guardam um caminho absoluto de máquina de desenvolvimento. Isso é informação de ambiente, não uma credencial.

## Limite desta revisão

- O remoto, no momento da consulta, expôs somente a branch `english-ui`. Outras branches que tenham existido e já não estejam no remoto não foram revisadas.
- A busca cobre padrões conhecidos. Um segredo em formato incomum pode não ter sido classificado.
- Valores encontrados não foram exibidos e não foram rotacionados, porque esta etapa não altera credenciais externas.
