# ---------- Frontend (React + Vite) ----------
FROM node:20-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
# El codigo llama a localhost:3000; en este servidor el backend esta en el 3002
RUN sed -i "s#http://localhost:3000#http://localhost:3002#g" src/components/*.jsx src/features/globalValues/globalSlice.js
RUN npm run build

# ---------- Servir con Nginx ----------
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
