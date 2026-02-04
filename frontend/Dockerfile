# ==========================================
# PROYECTO: GESTO_TAFP
# Archivo: frontend/Dockerfile
# Descripción: Instrucciones para construir la interfaz visual (React/Vite).
# ==========================================

# 1. IMAGEN BASE (El Sistema Operativo Ligero)
# Usamos 'alpine'. Es una versión de Linux ultra-minimalista.
# A diferencia del Backend, el Frontend NO necesita librerías complejas de base de datos.
# Por eso elegimos la opción más ligera y rápida disponible.
FROM node:22-alpine

# 2. DIRECTORIO DE TRABAJO
# Establecemos '/app' como la carpeta raíz dentro del contenedor.
WORKDIR /app

# 3. CAPA DE DEPENDENCIAS (Optimización de Caché)
# Copiamos primero solo los archivos que definen las librerías (package.json).
# Docker guardará esto en memoria. Si no instalas librerías nuevas,
# se saltará el paso de instalación en el futuro, haciendo la construcción muy rápida.
COPY package*.json ./

# 4. INSTALACIÓN DE PAQUETES
# Descarga React, Vite, Tailwind y todas las herramientas de diseño.
RUN npm install

# 5. CÓDIGO FUENTE
# Copiamos todos los archivos de tu proyecto (pantallas, estilos, imágenes) al contenedor.
COPY . .

# 6. PUERTO DE ACCESO
# Documentamos que la aplicación web estará disponible en el puerto 5173.
EXPOSE 5173

# 7. COMANDO DE INICIO
# "npm run dev": Inicia el servidor de desarrollo de Vite.
# "-- --host": ¡MUY IMPORTANTE! Por defecto, Vite solo funciona en "localhost" (dentro del contenedor).
# Esta bandera le dice: "Acepta conexiones desde fuera", permitiendo que tu navegador (Chrome) lo vea.
CMD ["npm", "run", "dev", "--", "--host"]