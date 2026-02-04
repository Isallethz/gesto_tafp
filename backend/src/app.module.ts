// ==========================================
// PROYECTO: GESTO_TAFP
// Archivo: backend/src/app.module.ts
// Descripción: Módulo Raíz (Root Module).
// ==========================================
import { CasosModule } from './casos/casos.module';
import { Module } from '@nestjs/common';

// 1. IMPORTACIONES DE COMPONENTES DEL SISTEMA
import { PrismaService } from './prisma.service';

// Módulo de Autenticación
import { AuthController } from './auth/auth.controller';

// Módulo de Casos y Prestaciones (LO NUEVO)
import { CasosController } from './casos/casos.controller';
import { CasosService } from './casos/casos.service';

// Si tienes el AppController por defecto (Hello World), descomenta las líneas siguientes:
// import { AppController } from './app.controller';
// import { AppService } from './app.service';

@Module({
  imports: [CasosModule],
  
  // 2. CONTROLADORES (Rutas URL)
  // Aquí registramos las rutas de /auth y /casos
  controllers: [
    AuthController, 
    CasosController
    // AppController, // Descomentar si usas el controlador base
  ],

  // 3. PROVEEDORES (Lógica y Base de Datos)
  // Aquí registramos los servicios que conectan con la BD
  providers: [
    PrismaService, 
    CasosService
    // AppService, // Descomentar si usas el servicio base
  ],
})
export class AppModule {}