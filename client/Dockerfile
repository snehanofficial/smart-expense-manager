# syntax=docker/dockerfile:1.7

ARG NODE_VERSION=22.22.1
ARG PNPM_VERSION=12.18.0
ARG NGINX_VERSION=1.27-alpine

FROM node:${NODE_VERSION}-bookworm-slim AS base
ARG PNPM_VERSION
ENV PNPM_HOME="/pnpm"
ENV PATH="${PNPM_HOME}:${PATH}"
RUN npm install -g "pnpm@${PNPM_VERSION}" --no-audit --no-fund
WORKDIR /app

# Install only dependencies required by the client workspace and its shared contracts.
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY client/package.json ./client/package.json
COPY server/package.json ./server/package.json
COPY shared/contracts/package.json ./shared/contracts/package.json
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --filter @smart-expense-manager/client... --store-dir=/pnpm/store

# Build static production assets with Vite.
FROM deps AS build
ARG VITE_API_BASE_URL=http://localhost:4000
ENV VITE_API_BASE_URL=${VITE_API_BASE_URL}
COPY shared/contracts ./shared/contracts
COPY client ./client
RUN pnpm --filter @smart-expense-manager/client build

# Hardened unprivileged Nginx runtime (runs as UID 101, listens on 8080).
FROM nginxinc/nginx-unprivileged:${NGINX_VERSION} AS runtime
LABEL org.opencontainers.image.title="smart-expense-manager-web" \
      org.opencontainers.image.description="Unprivileged Nginx static host and API proxy for Smart Expense Manager"

COPY --chown=101:101 client/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build --chown=101:101 /app/client/dist /usr/share/nginx/html

USER 101
EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz >/dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
