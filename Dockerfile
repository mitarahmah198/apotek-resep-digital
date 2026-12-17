FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm config set fetch-retries 5 \
 && npm config set fetch-retry-mintimeout 20000 \
 && npm config set fetch-retry-maxtimeout 120000 \
 && npm install --omit=dev --prefer-offline --no-audit --no-fund

FROM node:20-alpine
WORKDIR /app
#RUN apk add --no-cache curl

COPY --from=builder /app/node_modules ./node_modules
COPY . .

RUN mkdir -p /app/data-app && chown -R node:node /app

USER node
EXPOSE 8082

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost:8082/health || exit 1

CMD ["node", "server.js"]
