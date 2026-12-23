# syntax=docker/dockerfile:1.7

ARG NODE_VERSION=22.22.1
ARG PNPM_VERSION=12.18.0

FROM node:${NODE_VERSION}-bookworm-slim AS base
ARG PNPM_VERSION
ENV PNPM_HOME="/pnpm"
ENV PATH="${PNPM_HOME}:${PATH}"
RUN npm install -g "pnpm@${PNPM_VERSION}" --no-audit --no-fund
WORKDIR /app

# Install only dependencies required by the server workspace and its shared contracts.
FROM base AS deps
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
COPY client/package.json ./client/package.json
COPY server/package.json ./server/package.json
COPY shared/contracts/package.json ./shared/contracts/package.json
RUN --mount=type=cache,id=pnpm-store,target=/pnpm/store \
    pnpm install --frozen-lockfile --filter @smart-expense-manager/server... --store-dir=/pnpm/store

# Generate Prisma Client against the workspace schema.
# A placeholder DATABASE_URL is scoped strictly to this build command so no credentials enter image layers.
FROM deps AS build
COPY shared/contracts ./shared/contracts
COPY server/prisma ./server/prisma
COPY server/prisma.config.mjs ./server/prisma.config.mjs
COPY server/src ./server/src
RUN DATABASE_URL="postgresql://placeholder:placeholder@localhost:5432/placeholder" \
    pnpm --filter @smart-expense-manager/server db:generate

# One-shot database migration stage (run via Compose before starting runtime).
FROM build AS migrate
LABEL org.opencontainers.image.title="smart-expense-manager-migrate" \
      org.opencontainers.image.description="Prisma migration runner for Smart Expense Manager"
WORKDIR /app/server
USER node
CMD ["./node_modules/.bin/prisma", "migrate", "deploy"]

# Production runtime stage: clean base image, non-root user, minimal surface.
FROM node:${NODE_VERSION}-bookworm-slim AS runtime
LABEL org.opencontainers.image.title="smart-expense-manager-api" \
      org.opencontainers.image.description="Express 5 + Better Auth + Prisma API for Smart Expense Manager"

ENV NODE_ENV=production
ENV PORT=4000

WORKDIR /app
COPY --from=build --chown=node:node /app/package.json ./package.json
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/shared/contracts ./shared/contracts
COPY --from=build --chown=node:node /app/server/package.json ./server/package.json
COPY --from=build --chown=node:node /app/server/node_modules ./server/node_modules
COPY --from=build --chown=node:node /app/server/src ./server/src

WORKDIR /app/server
USER node
EXPOSE 4000

HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 4000) + '/health').then(r => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "src/server.js"]
