# Imagen base de Node.js
FROM node:20-alpine

# Directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar primero los archivos de dependencias
COPY package.json package-lock.json ./

# Instalar dependencias exactas del package-lock.json
RUN npm ci

# Copiar el resto del código
COPY . .

# Puerto en el que escucha la API
EXPOSE 3000

# Comando de inicio
CMD ["node", "server.js"]
