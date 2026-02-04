// ==========================================
// PROYECTO: GESTO_TAFP
// Archivo: backend/src/auth/auth.controller.ts
// Descripción: Controlador de Autenticación (Login limpio)
// ==========================================
import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import * as bcrypt from 'bcrypt';

@Controller('auth')
export class AuthController {
  
  constructor(private prisma: PrismaService) {}

  @Post('login') 
  async login(@Body() body: { email: string; password: string }) {
    
    // 1. Buscar el usuario por correo
    const user = await this.prisma.usuario_interno.findFirst({
      where: { correo_usuario_i: body.email },
    });

    // 2. Validar si existe
    if (!user) {
      throw new UnauthorizedException('Usuario no encontrado');
    }

    // 3. Validar si está activo
    if (user.status_usuario_i === false) {
       throw new UnauthorizedException('Usuario inactivo');
    }

    // 4. Verificar la contraseña (Comparar hash)
    const isMatch = await bcrypt.compare(body.password, user.password_usuario);
    
    if (!isMatch) {
      throw new UnauthorizedException('Contraseña incorrecta');
    }

    // 5. Preparar respuesta (Eliminar contraseña y manejar BigInt)
    const { password_usuario, ...resto } = user;
    
    // Convertimos BigInt a String para que no de error 500
    const userSafe = JSON.parse(JSON.stringify(resto, (key, value) =>
      typeof value === 'bigint' ? value.toString() : value
    ));

    // 6. Retornar Token y Usuario adaptado para el Frontend
    return {
      access_token: 'token_simulado_123', // En el futuro aquí generaremos un JWT real
      user: {
        ...userSafe,
        // TRADUCCIÓN DE CAMPOS:
        // El frontend espera "id", "nombre", "email", pero la BD tiene "id_usuario_i", etc.
        // Aquí hacemos el puente para que diga "Bienvenido Admin" y no "undefined".
        id: userSafe.id_usuario_i,
        nombre: userSafe.nombre_usuario_i,
        apellido: userSafe.apellido_usuario_i,
        email: userSafe.correo_usuario_i
      },
    };
  }
}