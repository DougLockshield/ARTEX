# syntax=docker/dockerfile:1
#
# Runtime image. The Linux binary is built on the host and copied from
# dist/<TARGETARCH>/artex. Self-update remains disabled.
#
# Host build before docker build:
#   cd web && npm ci && npm run build:static && cd ..
#   mkdir -p server/webui/dist dist/amd64
#   cp -R web/out/. server/webui/dist/
#   CGO_ENABLED=0 GOOS=linux GOARCH=amd64 go build -tags embedui -o dist/amd64/artex ./cmd/artex
#   docker build -t artex:local .
FROM python:3.12-slim-bookworm
ARG TARGETARCH
# Defense policy: do not pipe a remotely downloaded installer into a shell.
# Node 20.20.2 is installed from the official tarball after SHA-256 verification.
RUN apt-get update && apt-get install -y --no-install-recommends \
      ca-certificates ripgrep curl wget vim git jq unzip xz-utils \
      dnsutils iputils-ping netcat-openbsd inetutils-telnet whois nmap \
    && rm -rf /var/lib/apt/lists/*
RUN set -eux; \
    case "${TARGETARCH}" in \
      amd64) NODE_ARCH=x64; NODE_SHA=df770b2a6f130ed8627c9782c988fda9669fa23898329a61a871e32f965e007d ;; \
      arm64) NODE_ARCH=arm64; NODE_SHA=73093db209e4e9e09dd7d15a47aeaab1b74833830df03efa5f942a1122c5fa71 ;; \
      *) echo "unsupported TARGETARCH=${TARGETARCH}" >&2; exit 1 ;; \
    esac; \
    curl -fsSLO "https://nodejs.org/dist/v20.20.2/node-v20.20.2-linux-${NODE_ARCH}.tar.xz"; \
    echo "${NODE_SHA}  node-v20.20.2-linux-${NODE_ARCH}.tar.xz" | sha256sum -c -; \
    tar -xJf "node-v20.20.2-linux-${NODE_ARCH}.tar.xz" -C /usr/local --strip-components=1; \
    rm -f "node-v20.20.2-linux-${NODE_ARCH}.tar.xz"; \
    node -v; \
    npm -v
# Defense policy: floating npm tags (@latest) are not an approved install.
# These versions are pinned. Browser download stays inside this pinned Playwright release.
RUN npm install -g @playwright/mcp@0.0.88 @playwright/cli@0.1.27 playwright@1.66.1 \
    && playwright-cli --help \
    && playwright install --with-deps chromium \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY dist/${TARGETARCH}/artex /app/artex
COPY start.sh /app/start.sh
RUN chmod +x /app/artex /app/start.sh
COPY skills/ /app/skills/
VOLUME ["/app/data"]
EXPOSE 8787 8788
ENTRYPOINT ["/app/start.sh"]
CMD ["-addr", ":8787", "-proxy", ":8788"]
