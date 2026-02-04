// ==========================================
// PROYECTO: GESTO_TAFP
// Archivo: backend/src/app.controller.spec.ts
// Descripción: Suite de Pruebas Unitarias (Unit Testing).
// Verifica el comportamiento aislado del controlador principal.
// Garantiza que la lógica de negocio básica responda según lo esperado.
// ==========================================

// 1. IMPORTACIÓN DE UTILIDADES DE TESTING
// NestJS utiliza 'Jest' bajo el capó, pero provee herramientas adicionales
// para simular la inyección de dependencias y módulos de la aplicación.
import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// 2. DEFINICIÓN DE LA SUITE DE PRUEBAS
// 'describe': Agrupa un conjunto de pruebas relacionadas.
// En este caso, todas las pruebas referentes al 'AppController'.
describe('AppController', () => {
  let appController: AppController;

  // 3. FASE DE CONFIGURACIÓN (SETUP)
  // 'beforeEach': Se ejecuta antes de CADA prueba individual ('it').
  // Su objetivo es reiniciar el entorno para que cada prueba sea "limpia" e independiente.
  beforeEach(async () => {
    
    // A. CREACIÓN DEL MÓDULO DE PRUEBA (Sandbox)
    // Creamos un módulo de aplicación virtual/simulado.
    // No levantamos toda la aplicación real, solo las piezas necesarias para este test.
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController], // Pieza a probar.
      providers: [AppService],      // Dependencias necesarias.
    }).compile(); // Compila el módulo virtual en memoria.

    // B. INSTANCIACIÓN
    // Obtenemos una instancia del controlador lista para ser usada dentro del entorno de prueba.
    appController = app.get<AppController>(AppController);
  });

  // 4. CASOS DE PRUEBA INDIVIDUALES
  describe('root', () => {
    
    // CASO 1: VERIFICACIÓN DE RESPUESTA BÁSICA
    // 'it': Define una prueba específica.
    // Descripción: "Debería retornar 'Hello World!'".
    it('should return "Hello World!"', () => {
      
      // EJECUCIÓN Y ASERCIÓN (Expectativa)
      // Ejecutamos el método .getHello() del controlador.
      // expect(...).toBe(...): Validamos que el resultado sea EXACTAMENTE igual a la cadena esperada.
      // Si el controlador devuelve "Hola Mundo" o "Hello world", la prueba fallará (Rojo).
      expect(appController.getHello()).toBe('Hello World!');
    });
  });
});