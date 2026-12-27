# ARTEX Lab

Aplicação ARTEX para instalação em laboratório isolado.

Repositório privado: [https://github.com/DougLockshield/ARTEX](https://github.com/DougLockshield/ARTEX)

Self-update, consulta ao upstream e troca automática do executável permanecem desativados. A licença AGPL-3.0 e os créditos originais estão preservados.

## Recomendações de segurança

- Use uma máquina virtual dedicada.
- Isole essa máquina da rede corporativa.
- Restrinja o acesso da máquina virtual à internet.
- Use credenciais exclusivas do laboratório.
- Não compartilhe arquivos entre a máquina virtual e o hospedeiro.
- Crie um snapshot antes de qualquer alteração.
- Monitore as conexões externas originadas no laboratório.

Não clone, não baixe release e não puxe imagem de `Autumn-27/ARTEX` ou `autumn27/artex`.

## Requisitos

- Linux
- Git
- Go 1.26 ou superior
- Node.js 20 ou superior e npm
- PostgreSQL 16
- Docker e Docker Compose, apenas se for usar o caminho Docker

## Instalação local

```bash
git clone https://github.com/DougLockshield/ARTEX.git
cd ARTEX
cp config.example.json config.json
```

Edite `config.json` com host, porta, usuário e senha do PostgreSQL do laboratório. Não reutilize senha de outro ambiente.

```bash
cd web && npm ci && npm run build:static && cd ..
mkdir -p server/webui/dist
cp -R web/out/. server/webui/dist/
CGO_ENABLED=0 go build -tags embedui -o artex ./cmd/artex
./start.sh
```

Abra `http://localhost:8787` e conclua o setup inicial.

## Instalação com Docker

Obtenha antes as imagens oficiais. O Compose não faz pull automático.

```bash
docker pull postgres:16-alpine
docker pull python:3.12-slim-bookworm
cp .env.example .env
```

Edite `.env` e troque `POSTGRES_PASSWORD` por uma senha exclusiva do laboratório.

```bash
cd web && npm ci && npm run build:static && cd ..
mkdir -p server/webui/dist dist/amd64
cp -R web/out/. server/webui/dist/
CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -tags embedui -o dist/amd64/artex ./cmd/artex
docker compose up -d --build --pull never
```

Em ARM, use `GOARCH=arm64` e `dist/arm64/artex`.

Abra `http://localhost:8787`.

## O que esta instalação não faz

- Não atualiza sozinha a partir do upstream.
- Não executa instalador remoto.
- Não baixa a imagem `autumn27/artex`.
- Não grava senha, token ou `.env` no repositório.

Controles e riscos restantes: [defense/README.md](defense/README.md) e [defense/RESIDUAL_RISKS.md](defense/RESIDUAL_RISKS.md).
