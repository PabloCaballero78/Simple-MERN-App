# ---------- Backend (Node + Express) ----------
FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

# ---------- Etapa TEST ----------
FROM base AS test
RUN node --test tests/app.test.js

# ---------- Imagen final ----------
FROM node:20-alpine AS prod
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY app.js ./
COPY controllers ./controllers
COPY db ./db
COPY models ./models
COPY routes ./routes
ENV PORT=3000
EXPOSE 3000
CMD ["node", "app.js"]
