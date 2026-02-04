# ==========================================
# PROYECTO: GESTO_TAFP
# Archivo: backend/Dockerfile
# Descripción: "Receta de cocina" digital.
# Define paso a paso cómo construir el servidor Backend desde cero.
# ==========================================

# 1. IMAGEN BASE (El Sistema Operativo)
# Usamos 'node:22-slim' que está basado en Debian.
# A diferencia de 'Alpine' (que es muy recortado), Debian tiene mejor compatibilidad
# con librerías estándar, solucionando el problema de OpenSSL/Prisma.
FROM node:22-slim

# 2. INSTALACIÓN DE HERRAMIENTAS DEL SISTEMA
# Prisma necesita OpenSSL para encriptar la conexión con la base de datos.
# 'apt-get' es el gestor de paquetes de Debian (como la "App Store" de Linux).
# Actualizamos el catálogo y descargamos OpenSSL explícitamente.
RUN apt-get update -y && apt-get install -y openssl

# 3. DIRECTORIO DE TRABAJO
# Creamos una carpeta llamada '/app' dentro del contenedor.
# A partir de ahora, todos los comandos se ejecutarán allí.
WORKDIR /app

# 4. CAPA DE DEPENDENCIAS (Estrategia de Caché)
# Copiamos solo los archivos de configuración de librerías primero.
# Docker es inteligente: si estos archivos no cambian, se salta el paso de instalar
# internet (npm install) en la próxima construcción, ahorrando mucho tiempo.
COPY package*.json ./

# 5. INSTALACIÓN DE PAQUETES
# Descarga e instala todas las librerías listadas (NestJS, React, Prisma, bcrypt, etc.)
# dentro del contenedor.
RUN npm install

# 6. CÓDIGO FUENTE
# Ahora sí, copiamos todo el resto de tu código (carpetas src, prisma, etc.)
# desde tu PC hacia la carpeta '/app' del contenedor.
COPY . .

# 7. GENERACIÓN DEL CLIENTE DE BASE DE DATOS
# Ejecuta el comando de Prisma para leer tu archivo 'schema.prisma'.
# Crea los archivos necesarios para que el código entienda la estructura de la BD.
# Al hacerse aquí, detecta automáticamente que está en Debian y usa los binarios correctos.
RUN npx prisma generate

# 8. COMANDO DE INICIO
# La instrucción final. Le dice al contenedor qué hacer cuando termine de construirse:
# "Ejecuta el script de desarrollo para encender el servidor".
CMD ["npm", "run", "start:dev"]

