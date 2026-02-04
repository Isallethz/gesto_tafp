// ==========================================
// PROYECTO: GESTO_TAFP
// Archivo: backend/src/app.controller.ts
// Descripción: Controlador Raíz (Root Controller).
// Componente encargado de manejar las solicitudes HTTP al dominio base del API.
// Actúa como el punto de entrada predeterminado para verificar el estado del servicio.
// ==========================================

// 1. IMPORTACIONES DEL NÚCLEO (CORE)
// 'Controller': Decorador que marca la clase como un controlador de rutas.
// 'Get': Decorador que mapea solicitudes HTTP con el verbo GET.
import { Controller, Get } from '@nestjs/common';

// 2. IMPORTACIÓN DE LA LÓGICA DE NEGOCIO
// Importamos el servicio que contiene la lógica real que este controlador ejecutará.
import { AppService } from './app.service';

// 3. DEFINICIÓN DEL CONTROLADOR
// @Controller(): Al estar vacío los paréntesis, este controlador maneja la ruta raíz ('/').
// Es decir: http://localhost:3000/
@Controller()
export class AppController {
  
  // 4. INYECCIÓN DE DEPENDENCIAS (CONSTRUCTOR)
  // Se aplica el patrón de Inversión de Control (IoC).
  // El framework inyecta automáticamente una instancia de 'AppService' (singleton)
  // para que pueda ser utilizada dentro de esta clase sin necesidad de instanciarla manualmente.
  constructor(private readonly appService: AppService) {}

  // 5. DEFINICIÓN DEL ENDPOINT (MANEJADOR DE RUTA)
  // @Get(): Indica que este método se activa cuando el cliente hace una petición GET a la raíz.
  @Get()
  getHello(): string {
    // 6. DELEGACIÓN DE RESPONSABILIDAD
    // El controlador NO procesa la lógica. Su única función es recibir la petición
    // y delegar el trabajo al Servicio (AppService).
    // Retorna la respuesta del servicio directamente al cliente (navegador/frontend).
    return this.appService.getHello();
  }
}