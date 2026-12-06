FROM node:24-bookworm-slim
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build && mkdir -p /app/data && chown -R node:node /app
ENV NODE_ENV=production
ENV DATABASE_PATH=/app/data/lumora.sqlite
USER node
EXPOSE 3000
CMD ["npm", "start"]
