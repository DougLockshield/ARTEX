# ARTEX — Lockshield Edition

Console ARTEX para instalação em laboratório Linux isolado, com a interface de autenticação Lockshield Edition.

Self-update, consulta ao upstream e troca automática do executável permanecem desativados.

Guia detalhado da homologação: [docs/INSTALL_LOCKSHIELD_LINUX.md](docs/INSTALL_LOCKSHIELD_LINUX.md).

## Descrição breve

Esta edição instala o backend Go e a interface web a partir deste repositório privado. O primeiro acesso consiste em definir a senha, aceitar o Usage Notice e entrar com o usuário `ARTEX`.

Esta edição é instalada somente a partir deste repositório privado. O repositório original do projeto ARTEX e a imagem Docker `autumn27/artex` não são fontes de clone, release, atualização ou pull nesta distribuição.

## Pré-requisitos

- Linux
- Git
- Go 1.26 ou superior
- Node.js 20 ou superior e npm
- PostgreSQL 16
- `curl`, `xz-utils` e `ca-certificates`

No Ubuntu 24.04, os pacotes `golang-go` e `nodejs` do `apt` não atendem essas versões. Use os tarballs oficiais abaixo.

## Obtenção do código

O repositório é privado. Use uma credencial GitHub com acesso de leitura.

```bash
git clone --branch main --single-branch https://github.com/DougLockshield/ARTEX.git
cd ARTEX
git rev-parse HEAD
```

Se a máquina Linux não tiver credencial GitHub, clone na estação autenticada, gere um bundle e copie-o para o Linux. O procedimento está no guia detalhado.

## Instalação das dependências

```bash
sudo apt-get update
sudo apt-get install -y postgresql-16 postgresql-client-16 ca-certificates curl xz-utils git
```

```bash
cd /tmp
curl -fsSLO https://go.dev/dl/go1.26.12.linux-amd64.tar.gz
echo "625e6b3f7170876645a980a9c5813c1bba8b3182ba2d06f002b8dcbb599b9f1f  go1.26.12.linux-amd64.tar.gz" | sha256sum -c -
sudo rm -rf /usr/local/go
sudo tar -C /usr/local -xzf /tmp/go1.26.12.linux-amd64.tar.gz
```

```bash
cd /tmp
curl -fsSLO https://nodejs.org/dist/v20.20.2/node-v20.20.2-linux-x64.tar.xz
echo "df770b2a6f130ed8627c9782c988fda9669fa23898329a61a871e32f965e007d  node-v20.20.2-linux-x64.tar.xz" | sha256sum -c -
sudo tar -xJf /tmp/node-v20.20.2-linux-x64.tar.xz -C /usr/local --strip-components=1
```

```bash
echo 'export PATH=/usr/local/go/bin:/usr/local/bin:$PATH' >> ~/.profile
export PATH=/usr/local/go/bin:/usr/local/bin:$PATH
go version
node -v
npm -v
psql --version
```

Em ARM, use os tarballs `linux-arm64` e confira o SHA-256 correspondente.

## Configuração do banco de dados e da aplicação

```bash
sudo systemctl enable --now postgresql
sudo -u postgres psql -P pager=off -c "SHOW listen_addresses;" -c "SHOW port;"
sudo -u postgres psql -P pager=off -c "CREATE USER artex WITH PASSWORD 'CHANGE_ME_PG_PASSWORD';"
sudo -u postgres psql -P pager=off -c "CREATE DATABASE artex OWNER artex;"
```

```bash
cp config.example.json config.json
chmod 600 config.json
```

Edite `config.json`. O PostgreSQL do Ubuntu escuta em `5432`; o exemplo do repositório traz `5433`.

```json
{
  "database": {
    "host": "127.0.0.1",
    "port": 5432,
    "user": "artex",
    "password": "CHANGE_ME_PG_PASSWORD",
    "dbname": "artex",
    "sslmode": "disable"
  },
  "skill_dir": "/home/linux/ARTEX/skills"
}
```

Não grave `config.json` no Git. Não configure provedor de IA neste primeiro acesso.

## Compilação e inicialização

```bash
cd web
npm ci
npm run build:static
cd ..
mkdir -p server/webui/dist
cp -R web/out/. server/webui/dist/
CGO_ENABLED=0 go build -tags embedui -trimpath -o artex ./cmd/artex
```

Para acesso local:

```bash
./start.sh -addr 127.0.0.1:8787
```

Para acesso pela rede local do laboratório, use o IP da máquina Linux. Não encaminhe a porta 8787 no roteador.

```bash
LAN_IP=$(hostname -I | awk '{print $1}')
nohup ./start.sh -addr "${LAN_IP}:8787" > artex.log 2>&1 &
```

```bash
curl -sS "http://${LAN_IP}:8787/api/health"
curl -sS "http://${LAN_IP}:8787/api/auth/status"
```

Para encerrar:

```bash
pkill -TERM -f "./start.sh -addr ${LAN_IP}:8787"
```

## Primeiro acesso e configuração da senha

1. Abra `http://<IP_DA_REDE_LOCAL>:8787`.
2. Na primeira subida, a aplicação abre `/setup`.
3. Defina uma senha com pelo menos 8 caracteres e confirme.
4. Depois do setup, ou nas entradas seguintes, abra `/login`.
5. Clique em **Usage Notice**, role o texto até o final e aceite os termos.
6. O usuário é fixo: `ARTEX`.
7. Informe a senha e clique em **Log in**.

O botão **Log in** permanece bloqueado enquanto a senha estiver vazia ou o Usage Notice não tiver sido aceito.

O sucesso do login abre `/function/tasks`. Para sair, use **Log out** no menu do usuário.

## Licença e créditos originais

Este software é distribuído sob a GNU Affero General Public License v3.0. O texto completo está em [LICENSE](LICENSE).

A licença AGPL-3.0 e os créditos dos autores originais do projeto ARTEX estão preservados, inclusive no Usage Notice.

Controles defensivos: [defense/README.md](defense/README.md).
