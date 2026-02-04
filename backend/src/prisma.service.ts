// ==========================================
// PROYECTO: GESTO_TAFP
// Archivo: backend/src/prisma.service.ts
// Descripción: Servicio de Capa de Acceso a Datos (DAL).
// Extiende el cliente ORM de Prisma para integrarlo en el ecosistema de Inyección de Dependencias de NestJS.
// ==========================================

// 1. IMPORTACIONES DE INFRAESTRUCTURA
// 'Injectable': Decorador que marca la clase como un 'Provider' gestionado por el contenedor IoC.
// 'OnModuleInit': Interfaz del ciclo de vida que permite ejecutar lógica al arrancar el módulo.
import { Injectable, OnModuleInit } from '@nestjs/common';

// 'PrismaClient': Clase generada automáticamente por 'npx prisma generate'.
// Contiene todos los métodos tipados para acceder a las tablas (ej: this.usuario.findMany).
import { PrismaClient } from '@prisma/client';

// 2. DEFINICIÓN DEL SERVICIO
// La clase extiende 'PrismaClient', heredando todas sus funcionalidades de base de datos.
// Implementa 'OnModuleInit' para engancharse al proceso de arranque de la aplicación.
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  
  // 3. GESTIÓN DEL CICLO DE VIDA (CONEXIÓN)
  // Este método es invocado automáticamente por NestJS una vez que el módulo ha sido instanciado,
  // pero antes de que la aplicación comience a escuchar peticiones HTTP.
  async onModuleInit() {
    // Establece explícitamente la conexión TCP con la base de datos PostgreSQL.
    // Si la conexión falla aquí, la aplicación detendrá su inicio, previniendo
    // un estado de "zombie" (app corriendo pero sin base de datos).
    await this.$connect();
  }
}

