# --- Etapa 1: Build ---
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build  # ← genera dist/


# --- Etapa 2: Ejecutar ---
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --only=production

# Copiar dist completo
COPY --from=builder /app/dist ./dist

# 🔥 COPIAR ARCHIVOS JSON DESDE EL BUILDER
COPY --from=builder /app/src/data ./dist/data

EXPOSE 3000

CMD ["node", "dist/app.js"]
