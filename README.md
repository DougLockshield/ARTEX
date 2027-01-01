# ARTEX — Lockshield Edition

Edição independente derivada do projeto ARTEX, personalizada e mantida por **Douglas Lockshield**.

## Sobre esta edição

- Controles defensivos de supply chain.
- Atualizações manuais e versionadas pelo Git.
- Preservação da licença e dos créditos dos autores originais.

Os controles defensivos estão descritos em [defense/README.md](defense/README.md). Self-update, consultas ao upstream original, substituição automática do executável, instaladores remotos conhecidos, pull automático de imagens e publicação automática de releases permanecem desativados.

## Pré-requisitos

- Linux
- Git
- Go 1.26 ou superior
- Node.js 20 ou superior
- npm
- PostgreSQL 16
- `curl`, `xz-utils` e `ca-certificates`

No Ubuntu 24.04, os pacotes Go e Node.js disponíveis pelo `apt` não atendem às versões exigidas nesta instalação.

## Obtenção do código

```bash
git clone --branch main --single-branch https://github.com/DougLockshield/ARTEX.git
cd ARTEX
git rev-parse HEAD
```

## Instalação das dependências

### PostgreSQL e utilitários

```bash
sudo apt-get update
sudo apt-get install -y postgresql-16 postgresql-client-16 ca-certificates curl xz-utils git
```

### Go

```bash
cd /tmp
curl -fsSLO https://go.dev/dl/go1.26.12.linux-amd64.tar.gz
echo "625e6b3f7170876645a980a9c5813c1bba8b3182ba2d06f002b8dcbb599b9f1f  go1.26.12.linux-amd64.tar.gz" | sha256sum -c -
sudo rm -rf /usr/local/go
sudo tar -C /usr/local -xzf /tmp/go1.26.12.linux-amd64.tar.gz
```

### Node.js

```bash
cd /tmp
curl -fsSLO https://nodejs.org/dist/v20.20.2/node-v20.20.2-linux-x64.tar.xz
echo "df770b2a6f130ed8627c9782c988fda9669fa23898329a61a871e32f965e007d  node-v20.20.2-linux-x64.tar.xz" | sha256sum -c -
sudo tar -xJf /tmp/node-v20.20.2-linux-x64.tar.xz -C /usr/local --strip-components=1
```

### Verificação das dependências

```bash
echo 'export PATH=/usr/local/go/bin:/usr/local/bin:$PATH' >> ~/.profile
export PATH=/usr/local/go/bin:/usr/local/bin:$PATH
go version
node -v
npm -v
psql --version
```

Para arquiteturas ARM64, utilize os arquivos correspondentes e verifique seus respectivos checksums SHA-256.

## Configuração do banco de dados

```bash
sudo systemctl enable --now postgresql
sudo -u postgres psql -P pager=off -c "SHOW listen_addresses;" -c "SHOW port;"
sudo -u postgres psql -P pager=off -c "CREATE USER artex WITH PASSWORD 'CHANGE_ME_PG_PASSWORD';"
sudo -u postgres psql -P pager=off -c "CREATE DATABASE artex OWNER artex;"
```

Substitua `CHANGE_ME_PG_PASSWORD` por uma senha exclusiva do ambiente.

## Configuração da aplicação

Na raiz do repositório:

```bash
cp config.example.json config.json
chmod 600 config.json
```

Edite o arquivo `config.json` conforme as configurações do ambiente.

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

Ajuste o caminho de `skill_dir` conforme o diretório da instalação.

O PostgreSQL do Ubuntu utiliza a porta `5432` por padrão, enquanto o arquivo de exemplo do projeto utiliza `5433`.

Não versione o arquivo `config.json` nem configure provedores de IA durante a validação inicial.

## Compilação

```bash
cd web
npm ci
npm run build:static
cd ..
mkdir -p server/webui/dist
cp -R web/out/. server/webui/dist/
CGO_ENABLED=0 go build -tags embedui -trimpath -o artex ./cmd/artex
```

## Inicialização

### Acesso local

```bash
./start.sh -addr 127.0.0.1:8787
```

### Acesso pela rede do laboratório

```bash
LAN_IP=$(hostname -I | awk '{print $1}')
nohup ./start.sh -addr "${LAN_IP}:8787" > artex.log 2>&1 &
```

Verifique o funcionamento:

```bash
curl -sS "http://${LAN_IP}:8787/api/health"
curl -sS "http://${LAN_IP}:8787/api/auth/status"
```

Para encerrar o processo:

```bash
pkill -TERM -f "./start.sh -addr ${LAN_IP}:8787"
```

Não exponha a porta da aplicação à internet.

## Primeiro acesso

1. Abra o endereço da aplicação na porta `8787`.
2. Na primeira execução, configure sua senha na interface de setup.
3. Acesse a tela de login.
4. Leia e aceite o Usage Notice.
5. Utilize o usuário `ARTEX` e a senha configurada.

## Atualizações

As atualizações da Lockshield Edition são mantidas em [DougLockshield/ARTEX](https://github.com/DougLockshield/ARTEX).

O processo de atualização é manual e controlado. O repositório upstream original e suas imagens Docker não são utilizados como fontes de atualização desta edição.

Encerre a aplicação antes de iniciar o procedimento.

```bash
cd "$HOME/ARTEX"
git remote -v
git fetch origin
git log --oneline HEAD..origin/main
git rev-parse HEAD
git rev-parse origin/main
```

Após revisar as alterações:

```bash
git merge --ff-only origin/main
git rev-parse HEAD
```

Repita o procedimento de compilação, reinicie a aplicação e valide seu funcionamento e os controles defensivos.

Não utilize o mecanismo de self-update da aplicação nem versione arquivos de configuração contendo credenciais.

## Uso responsável

Use esta edição exclusivamente em ambientes controlados, isolados e expressamente autorizados. Preserve os controles defensivos, os avisos de segurança e os limites do escopo de avaliação.

## Histórico de alterações

Consulte o [CHANGELOG.md](CHANGELOG.md) para acompanhar as modificações desta edição.

## Licença e créditos

Este projeto é distribuído sob a [GNU Affero General Public License v3.0](LICENSE).

Os créditos dos autores e contribuidores originais da ARTEX, incluindo Autumn-27, permanecem preservados.

A interface web inclui componentes distribuídos sob a [licença MIT](web/LICENSE).

As modificações da Lockshield Edition também são distribuídas sob AGPL-3.0.

**Personalização e manutenção:** Douglas Lockshield.
