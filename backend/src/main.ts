import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'; // <--- 1. IMPORTAR

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Permite que el Frontend (React) se comunique con el Backend
  app.enableCors(); 

  // --- 2. CONFIGURACIÓN VISUAL (SWAGGER) ---
  const config = new DocumentBuilder()
    .setTitle('API GESTOR_TAFP')
    .setDescription('Documentación de los trámites legales')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // <--- La ruta será /api
  // ----------------------------------------

  // Parche para BigInt (Evita error de serialización)
  (BigInt.prototype as any).toJSON = function () {
    return this.toString();
  };

  await app.listen(3000);
  console.log(`🚀 API corriendo en: http://localhost:3000/api`);
}
bootstrap();