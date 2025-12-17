# 1️⃣ Imagen base de Node
FROM node:18

# 2️⃣ Directorio de trabajo dentro del contenedor
WORKDIR /app

# 3️⃣ Copiamos package.json y package-lock.json
COPY package*.json ./

# 4️⃣ Instalamos dependencias
RUN npm install

# 5️⃣ Copiamos todo el proyecto
COPY . .

# 6️⃣ Puerto que usa el backend
EXPOSE 4000

# 7️⃣ Comando para iniciar la app
CMD ["npm", "run", "dev"]

