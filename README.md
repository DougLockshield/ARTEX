# ARTEX — Lockshield Edition

Edição derivada do projeto ARTEX, personalizada por Douglas Lockshield.

Esta edição não é uma distribuição oficial dos autores originais do ARTEX. Os créditos desses autores e a licença AGPL-3.0 permanecem preservados.

Guia detalhado da homologação em Linux: [docs/INSTALL_LOCKSHIELD_LINUX.md](docs/INSTALL_LOCKSHIELD_LINUX.md).

Comunicação responsável de vulnerabilidades: [SECURITY.md](SECURITY.md).

## O que esta edição altera

- Interface de autenticação Lockshield Edition, com usuário fixo `ARTEX`, definição inicial de senha e aceite do Usage Notice.
- Controles defensivos de supply chain: self-update, consulta de versão ao upstream, troca automática do executável, instaladores remotos conhecidos, pull automático de imagem e publicação automática de release permanecem desativados.
- Instalação a partir deste repositório, com imagem local `artex:local` e sem uso da imagem Docker `autumn27/artex`.

O repositório original do projeto ARTEX e a imagem Docker `autumn27/artex` não são fontes de clone, release, atualização ou pull nesta distribuição.

As atualizações futuras desta edição serão mantidas no repositório [DougLockshield/ARTEX](https://github.com/DougLockshield/ARTEX).

## Personalizações e controles defensivos

A interface de login, setup e Usage Notice foi adaptada para a identidade Lockshield Edition. O primeiro acesso continua sendo definir a senha, aceitar o Usage Notice e entrar com o usuário `ARTEX`.

Os controles defensivos estão descritos em [defense/README.md](defense/README.md). Eles recusam atualização automática, consulta ao upstream, troca de binário, instaladores remotos conhecidos e pull automático. Não substituem isolamento de laboratório nem autorização de uso.

## Pré-requisitos

- Linux
- Git
- Go 1.26 ou superior
- Node.js 20 ou superior e npm
- PostgreSQL 16
- `curl`, `xz-utils` e `ca-certificates`

No Ubuntu 24.04, os pacotes `golang-go` e `nodejs` do `apt` não atendem essas versões. Use os tarballs oficiais abaixo.

## Obtenção do código

```bash
git clone --branch main --single-branch https://github.com/DougLockshield/ARTEX.git
cd ARTEX
git rev-parse HEAD
```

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

## Atualização manual desta edição

As atualizações futuras da ARTEX — Lockshield Edition serão mantidas em `DougLockshield/ARTEX`. O operador aplica cada atualização pelo Git, depois de revisar o commit.

Esse processo é manual e controlado. Ele é distinto do self-update da aplicação e da consulta de versão ao upstream original. Esses dois mecanismos permanecem desativados: `/api/update/apply` continua recusado, `/api/update/check` não consulta o upstream original e a inicialização não troca o executável.

1. Encerre o processo em execução.
2. No diretório da instalação, confira o remoto e revise os commits novos.

```bash
cd "$HOME/ARTEX"
git remote -v
git fetch origin
git log --oneline HEAD..origin/main
git rev-parse HEAD
git rev-parse origin/main
```

3. Avance somente para o commit revisado da branch `main` deste repositório.

```bash
git merge --ff-only origin/main
git rev-parse HEAD
```

4. Recompile o frontend e o backend com os mesmos comandos da seção de compilação.
5. Reinicie o serviço e confirme `/api/health` e `/api/auth/status`.
6. Confirme que `defense/policy.go` ainda mantém `SelfUpdateEnabled`, `UpstreamVersionCheckEnabled` e `BinaryReplacementEnabled` em `false`.

Não use o self-update da aplicação, não consulte o upstream original e não puxe a imagem `autumn27/artex`. Não grave `config.json` nem `.env` no Git.

## Uso responsável

Use esta edição somente em ambientes autorizados, isolados e sob controle do operador.

- Obtenha autorização explícita antes de qualquer teste.
- Limite o escopo a sistemas, redes e dados que você tenha permissão para avaliar.
- Não exponha a aplicação à internet.
- Não use a edição contra sistemas de terceiros, produção alheia ou alvos fora do escopo autorizado.
- Preserve o Usage Notice, a licença e os avisos de segurança.

O Usage Notice da aplicação descreve o escopo de uso pretendido pelos autores originais. Esta edição Lockshield não amplia esse escopo.

## Modificações desta edição

| Data | Modificação |
| --- | --- |
| 2026-12-09 | Linha de base documental de segurança do laboratório. |
| 2026-12-27 | Registro dos controles defensivos de supply chain e inclusão da aplicação instalável para laboratório isolado. |
| 2027-01-01 | Interface de autenticação Lockshield Edition, guia de instalação em Linux e apontamento da instalação para a branch `main`. |
| 2027-01-01 | Preparação documental para possível publicação: identificação da edição derivada, créditos, uso responsável e `SECURITY.md`. |
| 2027-01-01 | Registro de que as atualizações futuras desta edição serão mantidas em `DougLockshield/ARTEX`, com atualização manual pelo Git. |

## Licença e créditos originais

Este software é distribuído sob a GNU Affero General Public License v3.0. O texto completo está em [LICENSE](LICENSE).

O projeto original é o ARTEX, dos respectivos autores e contribuidores. O Usage Notice da aplicação atribui copyright e propriedade intelectual a esses autores e contribuidores. O caminho de módulo `github.com/Autumn-27/artex` e o crédito histórico a `Autumn-27` foram mantidos.

A interface web inclui componentes sob licença MIT, com o aviso em [web/LICENSE](web/LICENSE).

As modificações desta edição Lockshield também são oferecidas sob AGPL-3.0.
