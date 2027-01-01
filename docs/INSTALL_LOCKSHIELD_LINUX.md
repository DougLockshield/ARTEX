# Instalação da ARTEX — Lockshield Edition no Linux

Este documento registra a homologação em uma máquina Linux limpa e permite repetir a instalação manualmente.

A homologação foi feita na branch `ui/lockshield-login`, no commit `8f08b1ac944df7cd83e3f26b923c04548d3171c8`. Essa branch foi depois incorporada à `main`. A instalação atual deve usar a `main`.

O repositório de origem é privado: `https://github.com/DougLockshield/ARTEX.git`.

Esta edição é instalada somente a partir deste repositório privado. O repositório original do projeto ARTEX e a imagem Docker `autumn27/artex` não são fontes de clone, release, atualização ou pull nesta distribuição.

Self-update, consulta ao upstream original e troca automática do executável permanecem desativados.

Guia resumido: [README.md](../README.md).

## 1. Requisitos mínimos e versões utilizadas

| Item | Mínimo do projeto | Versão usada nesta homologação |
| --- | --- | --- |
| Sistema | Linux | Ubuntu 24.04.5 LTS (Noble), kernel 6.8.0-163-generic, x86_64 |
| CPU / memória / disco | Máquina dedicada de laboratório | 4 vCPU, 8.3 GiB RAM, disco de 14 GiB (cerca de 7.3 GiB livres ao final) |
| Git | Necessário | 2.43.0 |
| Go | 1.26 ou superior (`go.mod` pede 1.26.3) | 1.26.12 linux/amd64 |
| Node.js | 20 ou superior | 20.20.2 |
| npm | Acompanhar o Node 20 | 10.8.2 |
| PostgreSQL | 16 | 16.16 |
| Python | Útil para conferências locais | 3.12.3 |
| Docker | Apenas no caminho Docker | Não instalado; esta homologação usou o caminho local |

Os pacotes `golang-go` e `nodejs` do Ubuntu 24.04 **não** atendem o projeto: o `apt` oferece Go 1.22 e Node 18.19.1. Por isso Go e Node foram instalados a partir dos tarballs oficiais, com verificação SHA-256.

Não use o script remoto do NodeSource nem `curl | bash`. A política defensiva do repositório recusa instaladores remotos desse tipo.

## 2. Preparação do Linux

Use uma máquina virtual dedicada, isolada da rede corporativa.

Substitua `<IP_DO_LINUX>` e `<USUARIO_LINUX>` pelos valores da sua máquina.

Confirme o sistema:

```bash
ssh <USUARIO_LINUX>@<IP_DO_LINUX>
cat /etc/os-release
uname -a
df -h /
free -h
```

Finalidade: identificar distribuição, arquitetura, disco e memória antes de instalar qualquer pacote.

Confirme que a árvore inicial está limpa:

```bash
ls -la ~
```

Na homologação, o diretório pessoal continha apenas arquivos padrão do Ubuntu. Não havia `config.json`, `data/` nem instalação anterior da ARTEX.

O serviço `unattended-upgrades` do Ubuntu estava ativo. Ele não foi desligado. Os controles defensivos da ARTEX são independentes desse serviço do sistema operacional.

Havia atualizações pendentes do Ubuntu. Nenhuma delas foi aplicada, para não alterar a linha de base da homologação.

## 3. Dependências necessárias

Instale PostgreSQL 16 e utilitários básicos a partir dos repositórios do Ubuntu:

```bash
sudo apt-get update
sudo apt-get install -y postgresql-16 postgresql-client-16 ca-certificates curl xz-utils git
```

Finalidade: obter o banco exigido pelo backend e as ferramentas para baixar e extrair os tarballs oficiais.

Instale o Go 1.26.12:

```bash
cd /tmp
curl -fsSLO https://go.dev/dl/go1.26.12.linux-amd64.tar.gz
echo "625e6b3f7170876645a980a9c5813c1bba8b3182ba2d06f002b8dcbb599b9f1f  go1.26.12.linux-amd64.tar.gz" | sha256sum -c -
sudo rm -rf /usr/local/go
sudo tar -C /usr/local -xzf /tmp/go1.26.12.linux-amd64.tar.gz
```

Finalidade: obter um Go compatível com `go.mod` e conferir a integridade do arquivo antes de extrair.

Instale o Node.js 20.20.2, a mesma versão pinada no `Dockerfile` do repositório:

```bash
cd /tmp
curl -fsSLO https://nodejs.org/dist/v20.20.2/node-v20.20.2-linux-x64.tar.xz
echo "df770b2a6f130ed8627c9782c988fda9669fa23898329a61a871e32f965e007d  node-v20.20.2-linux-x64.tar.xz" | sha256sum -c -
sudo tar -xJf /tmp/node-v20.20.2-linux-x64.tar.xz -C /usr/local --strip-components=1
```

Finalidade: obter Node 20+ sem executar instalador remoto.

Coloque Go e Node no `PATH`:

```bash
echo 'export PATH=/usr/local/go/bin:/usr/local/bin:$PATH' >> ~/.profile
export PATH=/usr/local/go/bin:/usr/local/bin:$PATH
go version
node -v
npm -v
psql --version
```

Finalidade: tornar as ferramentas disponíveis nas sessões seguintes e registrar as versões efetivamente usadas.

## 4. Obtenção do código privado

Na máquina Linux, o clone HTTPS direto falhou porque o Git não tinha credencial do GitHub:

```bash
GIT_TERMINAL_PROMPT=0 git ls-remote https://github.com/DougLockshield/ARTEX.git HEAD
```

Resultado observado:

```text
fatal: could not read Username for 'https://github.com': terminal prompts disabled
```

Não grave token, senha ou chave do GitHub no repositório nem neste documento.

Caminho reproduzível usado nesta homologação:

1. Em uma estação já autenticada no GitHub, clone a branch e confira o hash.
2. Gere um bundle Git desse commit.
3. Copie o bundle para a máquina Linux.
4. Clone o bundle na máquina Linux e confira o hash de novo.

Na estação autenticada:

```bash
git clone --branch main --single-branch https://github.com/DougLockshield/ARTEX.git /tmp/artex-homolog-src
cd /tmp/artex-homolog-src
git rev-parse HEAD
git ls-remote origin refs/heads/main
git bundle create /tmp/artex-lockshield.bundle main
git bundle verify /tmp/artex-lockshield.bundle
```

Finalidade: obter o código do repositório privado e confirmar o commit da `main`.

Copie o bundle para o Linux:

```bash
scp /tmp/artex-lockshield.bundle <USUARIO_LINUX>@<IP_DO_LINUX>:/tmp/artex-lockshield.bundle
```

No Linux:

```bash
git clone -b main /tmp/artex-lockshield.bundle "$HOME/ARTEX"
cd "$HOME/ARTEX"
git rev-parse HEAD
git branch --show-current
git log -1 --oneline
```

Na homologação, o hash instalado foi `8f08b1ac944df7cd83e3f26b923c04548d3171c8`. Na instalação atual, confira se o `HEAD` corresponde ao commit da `main`.

Se a máquina Linux já tiver uma credencial GitHub válida, o clone direto também é aceitável:

```bash
git clone --branch main --single-branch https://github.com/DougLockshield/ARTEX.git "$HOME/ARTEX"
cd "$HOME/ARTEX"
git rev-parse HEAD
```

## 5. Conferência dos controles defensivos

Antes do build, confirme que a política continua desligada:

```bash
cd "$HOME/ARTEX"
grep -n "SelfUpdateEnabled\|UpstreamVersionCheckEnabled\|BinaryReplacementEnabled\|RemoteScriptExecutionEnabled" defense/policy.go
```

Valores esperados:

```text
SelfUpdateEnabled = false
UpstreamVersionCheckEnabled = false
BinaryReplacementEnabled = false
RemoteScriptExecutionEnabled = false
```

Não altere esses valores para contornar erro de instalação.

## 6. PostgreSQL do laboratório

Ative o serviço e confirme que ele escuta só em localhost:

```bash
sudo systemctl enable --now postgresql
sudo -u postgres psql -P pager=off -c "SHOW listen_addresses;" -c "SHOW port;"
ss -lnt | grep 5432
```

Resultado esperado: `listen_addresses = localhost` e `127.0.0.1:5432`.

Crie usuário e banco exclusivos do laboratório. Troque a senha pelo valor local; não reutilize senha de outro ambiente:

```bash
sudo -u postgres psql -P pager=off -c "CREATE USER artex WITH PASSWORD 'CHANGE_ME_PG_PASSWORD';"
sudo -u postgres psql -P pager=off -c "CREATE DATABASE artex OWNER artex;"
```

Finalidade: preparar um PostgreSQL novo, sem dados de homologações anteriores.

Teste a autenticação:

```bash
PGPASSWORD='CHANGE_ME_PG_PASSWORD' psql -h 127.0.0.1 -U artex -d artex -P pager=off -c "SELECT current_user, current_database();"
```

## 7. Configuração

Crie `config.json` a partir do exemplo, com os dados locais. Este arquivo não entra no Git.

```bash
cd "$HOME/ARTEX"
cp config.example.json config.json
chmod 600 config.json
```

Edite `config.json` e use valores fictícios como estes:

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

O `config.example.json` traz a porta `5433`. Nesta instalação o PostgreSQL do Ubuntu escuta em `5432`. Use a porta real do seu banco.

Não configure provedor de IA nesta etapa. Sem LLM, o motor permanece ocioso.

## 8. Build

Instale as dependências do frontend a partir do lockfile:

```bash
cd "$HOME/ARTEX/web"
npm ci
```

Finalidade: instalar exatamente as versões registradas em `package-lock.json`.

Gere o frontend estático:

```bash
cd "$HOME/ARTEX/web"
npm run build:static
```

Finalidade: produzir `web/out`, inclusive `/login` e `/setup` da interface Lockshield Edition.

Copie o frontend e compile o binário com a UI embutida:

```bash
cd "$HOME/ARTEX"
mkdir -p server/webui/dist
cp -R web/out/. server/webui/dist/
CGO_ENABLED=0 go build -tags embedui -trimpath -o artex ./cmd/artex
ls -lh ./artex
file ./artex
```

Finalidade: gerar um único executável Linux com a interface embutida.

Não execute `npm audit fix` nem `npm install -g npm@latest` durante a instalação. Isso alteraria o conjunto de dependências.

## 9. Inicialização e encerramento

O padrão do binário é `-addr :8787`, que escuta em todas as interfaces. Para acesso pela rede local do laboratório, publique a interface no IP da VM. Não encaminhe essa porta no roteador e não a exponha à internet.

```bash
cd "$HOME/ARTEX"
LAN_IP=$(hostname -I | awk '{print $1}')
nohup ./start.sh -addr "${LAN_IP}:8787" > "$HOME/ARTEX/artex-homolog.log" 2>&1 &
```

Finalidade: iniciar o backend no endereço da rede local. O proxy de tráfego permanece em `127.0.0.1:8788`. O PostgreSQL permanece em `127.0.0.1:5432`.

Confira a escuta e a saúde:

```bash
ss -lnt | grep -E '8787|8788|5432'
curl -sS "http://${LAN_IP}:8787/api/health"
curl -sS "http://${LAN_IP}:8787/api/auth/status"
```

Resultados esperados:

- `"${LAN_IP}:8787"`, `127.0.0.1:8788` e `127.0.0.1:5432`
- `{"ok":true,"service":"artex","version":"dev"}`
- `{"initialized":false}` na primeira subida, ou `{"initialized":true}` depois do setup
- log com `executable replacement is disabled by defense policy`
- log com `no LLM provider configured — engine idle until set via /api/llm or env`

Abra `http://<IP_DO_LINUX>:8787` a partir de outra máquina da mesma rede local.

Para encerrar:

```bash
pkill -TERM -f "./start.sh -addr ${LAN_IP}:8787"
ss -lnt | grep 8787 || echo ARTEX_STOPPED
```

O `start.sh` encaminha `SIGTERM` ao processo `artex` e registra a parada. Para subir de novo, repita o comando `nohup ./start.sh ...`.

## 10. Validação

### 10.1 Setup inicial de senha

Na primeira subida, `GET /api/auth/status` deve devolver `"initialized": false`. A interface redireciona para `/setup`.

A tela de setup da Lockshield Edition mostra:

- marca `ARTEX` e `LOCKSHIELD EDITION`
- título `Initialize password`
- campos de nova senha e confirmação
- botão `Set password and log in`

A senha precisa ter pelo menos 8 caracteres. Use um valor exclusivo do laboratório, por exemplo `CHANGE_ME_ADMIN_PASSWORD`.

Também é possível inicializar pela API:

```bash
curl -sS -X POST "http://${LAN_IP}:8787/api/auth/init" \
  -H 'Content-Type: application/json' \
  -d '{"password":"CHANGE_ME_ADMIN_PASSWORD"}'
curl -sS "http://${LAN_IP}:8787/api/auth/status"
```

Depois disso o status deve ser `"initialized": true`. Uma segunda chamada a `/api/auth/init` deve ser recusada.

### 10.2 Usage Notice

Abra `/login`.

1. Clique em `Usage Notice`.
2. Confirme o diálogo `ARTEX Usage notice and disclaimer`.
3. Confirme que o botão `I have read and agree to all terms` começa desabilitado.
4. Role o texto até o final.
5. Confirme a mensagem `You have viewed all terms`.
6. Aceite os termos.
7. Confirme que a caixa `I have read and agree` fica marcada.

O login permanece bloqueado enquanto a caixa não estiver marcada.

O texto do aviso preserva a licença AGPL-3.0 e os créditos dos autores originais.

### 10.3 Login

Na tela `/login`:

- o usuário é fixo: `ARTEX`
- a interface é a Lockshield Edition, em fundo preto/grafite com destaque vermelho
- informe a senha inicial
- aceite o Usage Notice
- clique em `Log in`

O sucesso redireciona para `/function/tasks`.

Uma senha incorreta deve devolver HTTP 401 na API:

```bash
curl -sS -o /tmp/login_fail.json -w '%{http_code}\n' \
  -X POST "http://${LAN_IP}:8787/api/auth/login" \
  -H 'Content-Type: application/json' \
  -d '{"username":"ARTEX","password":"wrong-password"}'
```

### 10.4 Logout

No canto inferior da barra lateral, abra o menu `ARTEX` e escolha `Log out`.

O navegador deve voltar para `/login`. Acessar `/function/tasks` sem sessão deve redirecionar de novo para `/login`.

### 10.5 Interface Lockshield Edition

Confira nas telas `/setup` e `/login`:

- wordmark `ARTEX` + `LOCKSHIELD EDITION`
- painel orbital vermelho
- texto `AI security assessment.`
- selo `Authorized access`
- rodapé `For authorized security testing only.`

### 10.6 Controles defensivos em execução

Sem token, `/api/update/check` e `/api/update/apply` respondem 401.

Com sessão autenticada:

- `/api/update/check` responde 200, `has_update=false`, `repo=""` e `reason=upstream version checks are disabled by defense policy`
- `/api/update/apply` responde 403 com `self-update is disabled by defense policy`

Não execute agentes, não crie tarefas de teste contra alvos e não configure provedores externos de IA.

## 11. Comandos efetivamente executados, em ordem

Os comandos abaixo foram os usados nesta homologação. Senhas, usuários e endereços reais foram omitidos.

### 11.1 Acesso e identificação

```bash
ping -c 2 <IP_DO_LINUX>
ssh <USUARIO_LINUX>@<IP_DO_LINUX>
hostname
whoami
uname -a
cat /etc/os-release
id
df -h /
free -h
ip -4 addr show
command -v git go node npm psql docker python3 curl wget tar
git --version
ss -lnt
ls -la ~
sudo -n true
apt-cache policy postgresql-16 nodejs npm golang-go
curl -I -m 10 https://github.com
GIT_TERMINAL_PROMPT=0 git ls-remote https://github.com/DougLockshield/ARTEX.git HEAD
locale
nproc
systemctl is-enabled unattended-upgrades
systemctl is-active unattended-upgrades
```

### 11.2 Pacotes do sistema

```bash
sudo apt-get update
sudo apt-get install -y postgresql-16 postgresql-client-16 ca-certificates curl xz-utils git
psql --version
```

### 11.3 Go e Node oficiais

```bash
cd /tmp
curl -fsSLO https://go.dev/dl/go1.26.12.linux-amd64.tar.gz
echo "625e6b3f7170876645a980a9c5813c1bba8b3182ba2d06f002b8dcbb599b9f1f  go1.26.12.linux-amd64.tar.gz" | sha256sum -c -
sudo rm -rf /usr/local/go
sudo tar -C /usr/local -xzf /tmp/go1.26.12.linux-amd64.tar.gz
/usr/local/go/bin/go version
curl -fsSLO https://nodejs.org/dist/v20.20.2/node-v20.20.2-linux-x64.tar.xz
echo "df770b2a6f130ed8627c9782c988fda9669fa23898329a61a871e32f965e007d  node-v20.20.2-linux-x64.tar.xz" | sha256sum -c -
sudo tar -xJf /tmp/node-v20.20.2-linux-x64.tar.xz -C /usr/local --strip-components=1
/usr/local/bin/node -v
/usr/local/bin/npm -v
```

### 11.4 Código

Os comandos abaixo são o registro histórico da homologação, quando a branch em uso era `ui/lockshield-login`. Para uma instalação nova, use os comandos da seção 4, apontando para a `main`.

Na estação autenticada:

```bash
git clone --branch ui/lockshield-login --single-branch https://github.com/DougLockshield/ARTEX.git /tmp/artex-homolog-src
git -C /tmp/artex-homolog-src rev-parse HEAD
git -C /tmp/artex-homolog-src ls-remote origin refs/heads/ui/lockshield-login
git -C /tmp/artex-homolog-src bundle create /tmp/artex-lockshield.bundle ui/lockshield-login
git bundle verify /tmp/artex-lockshield.bundle
scp /tmp/artex-lockshield.bundle <USUARIO_LINUX>@<IP_DO_LINUX>:/tmp/artex-lockshield.bundle
```

No Linux:

```bash
git clone -b ui/lockshield-login /tmp/artex-lockshield.bundle "$HOME/ARTEX"
cd "$HOME/ARTEX"
git rev-parse HEAD
git branch --show-current
git log -1 --oneline
grep -n "SelfUpdateEnabled\|UpstreamVersionCheckEnabled\|BinaryReplacementEnabled\|RemoteScriptExecutionEnabled" defense/policy.go
test ! -f config.json && test ! -d data && echo CLEAN_TREE_OK
```

### 11.5 Banco, configuração, build e subida

```bash
sudo systemctl enable --now postgresql
sudo -u postgres psql -P pager=off -c "SHOW listen_addresses;" -c "SHOW port;"
ss -lnt | grep 5432
sudo -u postgres psql -P pager=off -c "CREATE USER artex WITH PASSWORD 'CHANGE_ME_PG_PASSWORD';"
sudo -u postgres psql -P pager=off -c "CREATE DATABASE artex OWNER artex;"
PGPASSWORD='CHANGE_ME_PG_PASSWORD' psql -h 127.0.0.1 -U artex -d artex -P pager=off -c "SELECT current_user, current_database();"
# criar e proteger config.json conforme a seção 7
cd "$HOME/ARTEX/web" && npm ci
cd "$HOME/ARTEX/web" && npm run build:static
cd "$HOME/ARTEX"
mkdir -p server/webui/dist
cp -R web/out/. server/webui/dist/
CGO_ENABLED=0 go build -tags embedui -trimpath -o artex ./cmd/artex
nohup ./start.sh -addr 127.0.0.1:8787 > "$HOME/ARTEX/artex-homolog.log" 2>&1 &
curl -sS http://127.0.0.1:8787/api/health
curl -sS http://127.0.0.1:8787/api/auth/status
```

### 11.6 Validação, parada e nova subida

```bash
curl -sS -X POST http://127.0.0.1:8787/api/auth/init -H 'Content-Type: application/json' -d '{"password":"CHANGE_ME_ADMIN_PASSWORD"}'
curl -sS http://127.0.0.1:8787/api/auth/status
curl -sS -X POST http://127.0.0.1:8787/api/auth/login -H 'Content-Type: application/json' -d '{"username":"ARTEX","password":"CHANGE_ME_ADMIN_PASSWORD"}'
curl -sS -o /tmp/login_fail.json -w '%{http_code}\n' -X POST http://127.0.0.1:8787/api/auth/login -H 'Content-Type: application/json' -d '{"username":"ARTEX","password":"wrong-password"}'
# login autenticado em /api/update/check e /api/update/apply
pkill -TERM -f './start.sh -addr 127.0.0.1:8787'
nohup ./start.sh -addr 127.0.0.1:8787 >> "$HOME/ARTEX/artex-homolog.log" 2>&1 &
```

A validação visual inicial de setup, Usage Notice, login, logout e da interface Lockshield Edition foi feita no navegador por meio de um túnel SSH para `127.0.0.1:8787`.

### 11.7 Publicação na rede local do laboratório

Estes comandos foram executados depois, a pedido, para permitir acesso a partir de outra máquina da LAN:

```bash
pkill -TERM -f './start.sh -addr 127.0.0.1:8787'
cd "$HOME/ARTEX"
LAN_IP=$(hostname -I | awk '{print $1}')
nohup ./start.sh -addr "${LAN_IP}:8787" >> "$HOME/ARTEX/artex-homolog.log" 2>&1 &
ss -lnt | grep -E '8787|8788'
curl -sS "http://${LAN_IP}:8787/api/health"
curl -sS "http://${LAN_IP}:8787/api/auth/status"
```

Na estação da rede local:

```bash
curl -sS "http://<IP_DO_LINUX>:8787/api/health"
curl -sS "http://<IP_DO_LINUX>:8787/login/"
```

O navegador abriu `http://<IP_DO_LINUX>:8787/login/` e mostrou a tela Lockshield Edition.

## 12. Erros encontrados e soluções

| Erro | Causa | Solução |
| --- | --- | --- |
| Endereço inicial inacessível | O primeiro IP informado não pertencia à rede local da estação de trabalho. | Usar o IP alcançável da máquina Linux dedicada. |
| `go: command not found`, `node: command not found`, `psql: command not found` | A VM limpa não tinha as ferramentas do projeto. | Instalar PostgreSQL 16 pelo `apt` e Go/Node pelos tarballs oficiais. |
| `apt` oferece Go 1.22 e Node 18 | Os pacotes da distribuição são antigos demais. | Não usar `golang-go` nem `nodejs` do Ubuntu 24.04 para este projeto. |
| `could not read Username for 'https://github.com'` | O repositório é privado e a VM não tinha credencial GitHub. | Clonar na estação autenticada, conferir o hash, transferir um bundle e clonar o bundle no Linux. |
| `WARNING: terminal is not fully functional` / `Press RETURN to continue` | `git log` e `psql` abriram paginador em sessão SSH com TTY. | Usar `GIT_PAGER=cat`, `PAGER=cat` e `psql -P pager=off`. |
| `.git can't be found` durante `npm ci` | O script `prepare` do `husky` rodou dentro de `web/`, fora da raiz Git. | O aviso não impediu a instalação. Os 721 pacotes foram instalados. |
| `npm audit` reportou 28 vulnerabilidades | Achados já presentes nas dependências do frontend. | Não executar `npm audit fix` nesta homologação, para não alterar o lockfile. |
| Aviso de telemetria do Next.js | O `next build` informa a coleta anônima padrão. | Não impede o build. Em builds seguintes pode-se exportar `NEXT_TELEMETRY_DISABLED=1`. |
| Porta `5433` no `config.example.json` | O exemplo não coincide com o PostgreSQL padrão do Ubuntu. | Usar `5432`, a porta real observada com `SHOW port;`. |
| `/api/update/check` sem sessão devolve 401 | A rota exige autenticação. | Autenticar antes de conferir o bloqueio defensivo. Com sessão, a consulta ao upstream continua desativada. |
| Botão **Log in** bloqueado | A senha está vazia ou o Usage Notice ainda não foi aceito. | Aceitar o aviso após rolar o texto até o final e informar a senha. |

Nenhum controle de segurança foi desligado para contornar esses erros.

## 13. Evidências da homologação

- Sistema: Ubuntu 24.04.5 LTS, `x86_64`.
- Commit no Linux: `8f08b1ac944df7cd83e3f26b923c04548d3171c8`, branch `ui/lockshield-login`.
- Árvore inicial limpa: sem `config.json` e sem `data/` antes da instalação.
- `defense/policy.go` manteve self-update, consulta ao upstream e troca do executável em `false`.
- PostgreSQL 16.16 escutando só em `127.0.0.1:5432`.
- `npm ci` concluiu; `npm run build:static` gerou 31 rotas estáticas, inclusive `/login` e `/setup`.
- Binário `./artex`: ELF 64-bit x86-64, cerca de 50 MiB, compilado com Go 1.26.12.
- O bundle da interface contém `LOCKSHIELD`, `EDITION`, `Welcome back.` e `ARTEX Usage notice and disclaimer`.
- Primeira subida: health `ok`, `initialized: false`, bind `127.0.0.1:8787` e `127.0.0.1:8788`.
- Depois do pedido de acesso pela rede local, o backend passou a escutar no IP da LAN. Health, `/login` e `/api/auth/status` responderam a partir de outra máquina da rede local. O proxy `8788` e o PostgreSQL `5432` continuaram só em localhost.
- Setup inicial: `/api/auth/init` devolveu token; status passou a `initialized: true`.
- Login válido devolveu token; login inválido devolveu HTTP 401.
- No navegador: setup Lockshield, login Lockshield, Usage Notice com rolagem obrigatória, login até `/function/tasks`, logout de volta a `/login`.
- Depois do logout, `/function/tasks` voltou para `/login`.
- `/api/update/check` autenticado: consulta ao upstream desativada, `repo` vazio.
- `/api/update/apply` autenticado: HTTP 403, self-update desativado.
- Log: `no LLM provider configured`. Nenhuma tarefa foi criada.
- Parada e nova subida: health `ok` e `initialized: true`.
- `config.json`, `data/` e `jwt.key` permaneceram fora do Git.

## 14. Limitações conhecidas

- Esta homologação cobriu o caminho local, sem Docker.
- O disco da VM tem 14 GiB. Depois do build restaram cerca de 7.3 GiB.
- A VM não tinha credencial GitHub; o código chegou por bundle conferido contra o hash do repositório privado.
- O `apt` do Ubuntu 24.04 não fornece Go 1.26 nem Node 20.
- `npm audit` apontou vulnerabilidades nas dependências do frontend; elas não foram corrigidas aqui.
- O Ubuntu tinha atualizações pendentes e `unattended-upgrades` ativo. Isso não altera os bloqueios da ARTEX, mas a máquina ainda recebe atualizações do sistema operacional.
- O padrão `-addr :8787` escuta em todas as interfaces. A homologação inicial usou `127.0.0.1:8787`. O acesso de laboratório passou a usar o IP da rede local. Não encaminhe essa porta para a internet.
- Com o bind no IP da LAN, `http://127.0.0.1:8787` na própria VM deixa de responder. Use o IP da rede local.
- Sem provedor de IA, o motor fica ocioso. Isso foi intencional.
- Agentes, interceptação ofensiva e alvos externos não foram exercitados.
- Este documento usa valores fictícios para senhas. Troque-os na instalação real.

## 15. O que esta instalação não faz

- Não atualiza a ARTEX a partir do upstream original.
- Não puxa a imagem `autumn27/artex`.
- Não grava senha, token ou `config.json` no Git.
- Não publica o serviço fora da rede local do laboratório.
- Não configura provedores de IA nem executa agentes.
