import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class CasosService {
  constructor(private prisma: PrismaService) {}

  // ============================================================
  // A. MÉTODOS DE LECTURA (CATÁLOGOS)
  // ============================================================

  // 1. Obtener Árbol Geográfico
  async getCatalogoUbicaciones() {
    return this.prisma.provincia.findMany({
      include: {
        distrito: { 
          include: {
            corregimiento: { 
              include: {
                poblado: true 
              }
            }
          }
        }
      },
      orderBy: { id_provincia: 'asc' }
    });
  }

  // 2. Obtener Instituciones
  async getCatalogoInstituciones() {
    const sectores = await this.prisma.sector_publico.findMany({
      include: {
        institucion: {
          orderBy: { nombre_institucion: 'asc' }
        }
      }
    });

    const resultado: any = {};
    sectores.forEach(sector => {
      if (sector.nombre_sector && sector.institucion.length > 0) {
        resultado[sector.nombre_sector] = sector.institucion.map(inst => ({
          nombre: inst.nombre_institucion,
          sigla: inst.siglas_institucion
        }));
      }
    });
    return resultado;
  }

  // ============================================================
  // B. MÉTODOS DE ESCRITURA (GUARDAR)
  // ============================================================

  // 3. Crear Prestaciones Finales
  async crearSolicitudCompleta(data: any) {
    console.log('📝 Guardando Prestaciones...', data.personal?.cedula);
    const toBigInt = (val: any) => (val && val != '0' && val !== '') ? BigInt(val) : undefined;

    return await this.prisma.$transaction(async (tx) => {
      // 1. Institución
      let idInstitucionFinal = BigInt(1); 
      if (data.entidad?.nombre_entidad) {
        const inst = await tx.institucion.findFirst({
          where: { nombre_institucion: { contains: data.entidad.nombre_entidad, mode: 'insensitive' } }
        });
        if (inst) idInstitucionFinal = inst.id_institucion;
      }

      // 2. Ubicación y Poblado Dinámico
      const provId = toBigInt(data.personal.id_provincia);
      const distId = toBigInt(data.personal.id_distrito);
      const corrId = toBigInt(data.personal.id_corregimiento);
      
      let pobIdFinal: bigint | undefined = undefined;
      const direccionTexto = data.personal.direccion_especifica; // Texto libre del usuario

      if (direccionTexto && corrId) {
        // Buscar si ya existe ese "Poblado/Dirección"
        const pobladoExistente = await tx.poblado.findFirst({
          where: { 
            nombre_poblado: { equals: direccionTexto, mode: 'insensitive' },
            id_corregimiento: corrId
          }
        });

        if (pobladoExistente) {
          pobIdFinal = pobladoExistente.id_poblado;
        } else {
          // Crear nuevo Poblado
          const nuevoId = BigInt(Date.now() + Math.floor(Math.random() * 1000));
          const nuevoPoblado = await tx.poblado.create({
            data: {
              id_poblado: nuevoId,
              nombre_poblado: direccionTexto,
              id_corregimiento: corrId
            }
          });
          pobIdFinal = nuevoPoblado.id_poblado;
        }
      }

      // 3. Usuario
      const usuario = await tx.usuario_externo.upsert({
        where: { cedula_usuario_e: data.personal.cedula },
        update: {
          nombre_usuario_e: data.personal.nombre,
          apellido_usuario_e: data.personal.apellido,
          celular_usuario_e: data.personal.telefono,
          correo_usuario_e: data.personal.correo,
          id_provincia: provId,
          id_distrito: distId,
          id_corregimiento: corrId,
          id_poblado: pobIdFinal
        },
        create: {
          cedula_usuario_e: data.personal.cedula,
          nombre_usuario_e: data.personal.nombre,
          apellido_usuario_e: data.personal.apellido,
          celular_usuario_e: data.personal.telefono,
          correo_usuario_e: data.personal.correo,
          id_provincia: provId || BigInt(1),
          id_distrito: distId,
          id_corregimiento: corrId,
          id_poblado: pobIdFinal
        },
      });

      // 4. Abogado
      let abogadoId: bigint | null = null;
      if (data.tieneAbogado && data.abogado.idoneidad) {
        const abg = await tx.abogado_externo.findFirst({ where: { n_idoneidad_abogado: data.abogado.idoneidad } });
        if (abg) {
          abogadoId = abg.id_abogado;
        } else {
          const nuevo = await tx.abogado_externo.create({
            data: {
              nombre_abogado: data.abogado.nombre,
              n_idoneidad_abogado: data.abogado.idoneidad,
              cedula_abogado: data.abogado.cedula,
              celular_abogado_e: data.abogado.telefono,
              correo_abogado_e: data.abogado.correo
            }
          });
          abogadoId = nuevo.id_abogado;
        }
      }

      // 5. Caso
      const caso = await tx.caso.create({
        data: {
          numero_expediente: `PF-${Date.now()}`, 
          id_usuario_e: usuario.id_usuario_e,
          id_institucion: idInstitucionFinal, 
          posicion: data.entidad.cargo,
          inicio_labores: data.entidad.fechaInicio ? new Date(data.entidad.fechaInicio) : null,
          fin_labores: data.entidad.fechaFin ? new Date(data.entidad.fechaFin) : null,
          ultimo_salario: Number(data.entidad.ultimoSalario) || 0,
          hechos_formulario_caso: data.sustento,
          interesado_metodos_alt: data.masc === 'SI',
          firma_imagen_path: data.firma, 
          firma_fecha: new Date(),
          firma_aceptada_terminos: true,
          status_caso: 'PENDIENTE',
          tipo_caso: 'PRESTACIONES_FINALES',
          consecutivo_anual: Math.floor(Math.random() * 10000),
          anio_expediente: new Date().getFullYear(),
          fecha_entrada: new Date(),
        }
      });

      // 6. Historial
      if (data.historial?.length > 0) {
        const validos = data.historial.filter((h: any) => h.entidad);
        if (validos.length > 0) {
          await tx.f_pa_instituciones_previas.createMany({
            data: validos.map((h: any) => ({
              id_caso: caso.id_caso, nombre_entidad: h.entidad, cargo: h.cargo, periodo_texto: h.periodo
            }))
          });
        }
      }

      // 7. Prestaciones
      if (data.prestacionesSeleccionadas?.length > 0) {
        await tx.detalle_prestacion_caso.createMany({
          data: data.prestacionesSeleccionadas.map((p: any) => ({
            id_caso: caso.id_caso, id_tipo_prestacion: BigInt(p.id), monto_reclamado: Number(p.monto)||0, observacion: p.tiempo
          }))
        });
      }

      // 8. Reparto
      if (abogadoId) {
        await tx.reparto.create({ data: { id_caso: caso.id_caso, id_abogado_ext: abogadoId } });
      }

      return { success: true, expediente: caso.numero_expediente };
    });
  }

  // 4. Crear Recurso de Apelación
  async crearRecursoApelacion(data: any) {
    console.log('📝 Guardando Apelación...');
    const toBigInt = (val: any) => (val && val !== '') ? BigInt(val) : undefined;

    return await this.prisma.$transaction(async (tx) => {
      // Ubicación y Poblado Dinámico
      const provId = toBigInt(data.personal.id_provincia);
      const distId = toBigInt(data.personal.id_distrito);
      const corrId = toBigInt(data.personal.id_corregimiento);
      
      let pobIdFinal: bigint | undefined = undefined;
      const direccionTexto = data.personal.direccion_especifica;

      if (direccionTexto && corrId) {
        const pobladoExistente = await tx.poblado.findFirst({
          where: { 
            nombre_poblado: { equals: direccionTexto, mode: 'insensitive' },
            id_corregimiento: corrId
          }
        });

        if (pobladoExistente) {
          pobIdFinal = pobladoExistente.id_poblado;
        } else {
          const nuevoId = BigInt(Date.now() + Math.floor(Math.random() * 1000));
          const nuevoPoblado = await tx.poblado.create({
            data: {
              id_poblado: nuevoId,
              nombre_poblado: direccionTexto,
              id_corregimiento: corrId
            }
          });
          pobIdFinal = nuevoPoblado.id_poblado;
        }
      }

      // Usuario
      const usuario = await tx.usuario_externo.upsert({
        where: { cedula_usuario_e: data.personal.cedula },
        update: {
          nombre_usuario_e: data.personal.nombre,
          apellido_usuario_e: data.personal.apellido,
          celular_usuario_e: data.personal.telefono,
          correo_usuario_e: data.personal.correo,
          id_provincia: provId,
          id_distrito: distId,
          id_corregimiento: corrId,
          id_poblado: pobIdFinal // Usamos el ID del poblado encontrado o creado
        },
        create: {
          cedula_usuario_e: data.personal.cedula,
          nombre_usuario_e: data.personal.nombre,
          apellido_usuario_e: data.personal.apellido,
          celular_usuario_e: data.personal.telefono,
          correo_usuario_e: data.personal.correo,
          id_provincia: provId || BigInt(1),
          id_distrito: distId,
          id_corregimiento: corrId,
          id_poblado: pobIdFinal
        },
      });

      // Abogado
      let abogadoId: bigint | null = null;
      if (data.tieneAbogado && data.abogado.idoneidad) {
        const abg = await tx.abogado_externo.findFirst({ where: { n_idoneidad_abogado: data.abogado.idoneidad } });
        if (abg) abogadoId = abg.id_abogado;
        else {
           const nuevo = await tx.abogado_externo.create({
             data: {
               nombre_abogado: data.abogado.nombre, n_idoneidad_abogado: data.abogado.idoneidad,
               cedula_abogado: data.abogado.cedula, celular_abogado_e: data.abogado.telefono, correo_abogado_e: data.abogado.correo
             }
           });
           abogadoId = nuevo.id_abogado;
        }
      }

      // Caso
      const caso = await tx.caso.create({
        data: {
          numero_expediente: `RA-${Date.now()}`,
          id_usuario_e: usuario.id_usuario_e,
          id_institucion: BigInt(1),
          tipo_caso: 'RECURSO_APELACION',
          status_caso: 'PENDIENTE',
          
          funcionario_emisor: data.emisor.nombre,
          cargo_emisor: data.emisor.cargo,
          entidad_emisor: data.emisor.entidad,
          posicion: data.laboral.posicion,
          inicio_labores: data.laboral.fechaInicio ? new Date(data.laboral.fechaInicio) : null,
          permanente: data.laboral.esPermanente === 'SI',
          hechos_formulario_caso: data.sustento,
          interesado_metodos_alt: data.masc === 'SI',
          firma_imagen_path: data.firma,
          firma_fecha: new Date(),
          firma_aceptada_terminos: true,
          consecutivo_anual: Math.floor(Math.random() * 10000),
          anio_expediente: new Date().getFullYear(),
          fecha_entrada: new Date(),
        }
      });

      // Guardar Pruebas
      if (data.pruebas?.length > 0) {
        await tx.prueba_aportada.createMany({
          data: data.pruebas.map((p: string) => ({ id_caso: caso.id_caso, nombre_prueba: p }))
        });
      }
      
      // Guardar Acciones
      if (data.acciones?.length > 0) {
        await tx.accion_impugnada.createMany({
          data: data.acciones.map((a: string) => ({ id_caso: caso.id_caso, nombre_accion: a }))
        });
      }
      
      if (abogadoId) {
        await tx.reparto.create({ data: { id_caso: caso.id_caso, id_abogado_ext: abogadoId } });
      }

      return { success: true, expediente: caso.numero_expediente };
    });
  }

  // 5. Buscador
  async buscarExpediente(termino: string) {
    if (!termino) return null;
    const resultado = await this.prisma.caso.findFirst({
      where: {
        OR: [ { numero_expediente: termino }, { usuario_externo: { cedula_usuario_e: termino } } ]
      },
      orderBy: { fecha_entrada: 'desc' },
      include: {
        usuario_externo: { 
          include: { 
            provincia: true, 
            distrito: true, 
            corregimiento: true, 
            poblado: true 
          } 
        },
        institucion: true,
        f_pa_instituciones_previas: true,
        detalle_prestacion_caso: { include: { tipo_prestacion: true } },
        prueba_aportada: true,
        accion_impugnada: true,
        reparto: { include: { abogado_externo: true } }
      }
    });
    return JSON.parse(JSON.stringify(resultado, (key, value) => typeof value === 'bigint' ? value.toString() : value));
  }
}