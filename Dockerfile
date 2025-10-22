# Use Node LTS
FROM node:20-slim AS builder
WORKDIR /app
# Install dependencies
COPY package.json package-lock.json* ./
RUN npm ci --legacy-peer-deps || npm install --no-audit --no-fund
# Copy source
COPY . .
# Build next app
RUN npm run build

# Runtime image
FROM node:20-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
# Copy built app and node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/next.config.js ./next.config.js
COPY --from=builder /app/app ./app
COPY --from=builder /app/components ./components
COPY --from=builder /app/lib ./lib
COPY --from=builder /app/models ./models
COPY --from=builder /app/utils ./utils
COPY --from=builder /app/scripts ./scripts

# Expose port
EXPOSE 3000
# Start script will wait for MongoDB, seed, then start the server
CMD ["node","scripts/start-with-db.js"]
