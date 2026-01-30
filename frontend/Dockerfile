# STAGE 1: Build
FROM node:22-bookworm-slim AS builder

WORKDIR /app

# Force pure JS usage for build tools to avoid potential ARM binary issues during build
ENV ROLLUP_SKIP_NATIVE=true

COPY package*.json ./

# Clean install dependencies
RUN npm ci

COPY . .

# Build for production
RUN npm run build

# STAGE 2: Production Server (Nginx)
FROM nginx:alpine-slim

# Copy built assets from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy custom Nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
