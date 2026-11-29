# Multi-stage production build for Label Lens on Google Cloud Run
FROM node:22-alpine AS builder

WORKDIR /app

# Copy dependency manifests
COPY package*.json ./
COPY client/package*.json ./client/
COPY server/package*.json ./server/

# Install build dependencies
RUN npm --prefix client install
RUN npm --prefix server install
RUN npm install

# Copy source code
COPY client/ ./client/
COPY server/ ./server/

# Build Vite client production bundle
RUN npm --prefix client run build

# Runtime Stage
FROM node:22-alpine AS runner

WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080

# Copy manifests
COPY package*.json ./
COPY server/package*.json ./server/

# Install production dependencies
RUN npm --prefix server install --omit=dev
RUN npm install --omit=dev

# Copy application server and built client
COPY server/ ./server/
COPY --from=builder /app/client/dist ./client/dist

EXPOSE 8080

CMD ["node", "server/index.js"]
