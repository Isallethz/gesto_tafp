import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { CasosService } from './casos.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Casos')
@Controller('casos')
export class CasosController {
  constructor(private readonly casosService: CasosService) {}

  // 1. Endpoint para Prestaciones Finales
  @Post('prestaciones-finales')
  @ApiOperation({ summary: 'Crear solicitud de Prestaciones Finales' })
  async crearPrestaciones(@Body() data: any) {
    return this.casosService.crearSolicitudCompleta(data);
  }

  // 2. Endpoint para Apelación
  @Post('recurso-apelacion')
  @ApiOperation({ summary: 'Crear Recurso de Apelación' })
  async crearApelacion(@Body() data: any) {
    return this.casosService.crearRecursoApelacion(data);
  }

  // 3. BUSCADOR
  @Get('buscar/:termino')
  @ApiOperation({ summary: 'Buscar expediente por Cédula o Número de Caso' })
  @ApiResponse({ status: 200, description: 'Datos del caso encontrados.' })
  async buscar(@Param('termino') termino: string) {
    return this.casosService.buscarExpediente(termino);
  }

  // 4. CATÁLOGO: UBICACIONES (GET)
  @Get('catalogos/ubicaciones')
  @ApiOperation({ summary: 'Obtener árbol completo de provincias, distritos y corregimientos' })
  async getUbicaciones() {
    return this.casosService.getCatalogoUbicaciones();
  }

  // 5. CATÁLOGO: INSTITUCIONES (GET)
  @Get('catalogos/instituciones')
  @ApiOperation({ summary: 'Obtener instituciones agrupadas por sector público' })
  async getInstituciones() {
    return this.casosService.getCatalogoInstituciones();
  }
}