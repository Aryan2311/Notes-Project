FROM node:22-alpine AS Development
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
CMD ["npm", "run", "dev"]

FROM node:22-alpine AS Production-Dependencies
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM gcr.io/distroless/nodejs22 AS Production
WORKDIR /app
COPY --from=Production-Dependencies /app/node_modules ./node_modules
COPY src src
CMD [ "src/index.js"]