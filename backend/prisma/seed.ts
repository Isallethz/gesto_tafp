import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

// ==========================================
// 1. DATA DE INSTITUCIONES (COMPLETA)
// ==========================================
const INSTITUCIONES_RAW: any = {
  "OrganoLegislativo": [
    { "nombre": "ASAMBLEA NACIONAL", "sigla": "" }
  ],
  "OrganoEjecutivo": {
    "Ministerios": [
      { "nombre": "MINISTERIO DE LA PRESIDENCIA", "sigla": "" },
      { "nombre": "MINISTERIO DE COMERCIO E INDUSTRIAS", "sigla": "MICI" },
      { "nombre": "MINISTERIO DE DESARROLLO AGROPECUARIO", "sigla": "MIDA" },
      { "nombre": "MINISTERIO DE DESARROLLO SOCIAL", "sigla": "MIDES" },
      { "nombre": "MINISTERIO DE ECONOMÍA Y FINANZAS", "sigla": "MEF" },
      { "nombre": "MINISTERIO DE EDUCACIÓN", "sigla": "MEDUCA" },
      { "nombre": "MINISTERIO DE GOBIERNO", "sigla": "MINGO" },
      { "nombre": "MINISTERIO DE OBRAS PÚBLICAS", "sigla": "MOP" },
      { "nombre": "MINISTERIO DE RELACIONES EXTERIORES", "sigla": "MIREX" },
      { "nombre": "MINISTERIO DE SALUD", "sigla": "MINSA" },
      { "nombre": "MINISTERIO DE SEGURIDAD PÚBLICA", "sigla": "" },
      { "nombre": "MINISTERIO DE TRABAJO Y DESARROLLO LABORAL", "sigla": "MITRADEL" },
      { "nombre": "MINISTERIO DE VIVIENDA Y ORDENAMIENTO TERRITORIAL", "sigla": "MIVIOT" }
    ],
    "InstitucionesDescentralizadas": [
      { "nombre": "AUTORIDAD DE LA MICRO, PEQUEÑA Y MEDIANA EMPRESA", "sigla": "AMPYME" },
      { "nombre": "AUTORIDAD DE LOS RECURSOS ACUÁTICOS DE PANAMÁ", "sigla": "ARAP" },
      { "nombre": "AUTORIDAD DE PASAPORTES DE PANAMÁ", "sigla": "" },
      { "nombre": "AUTORIDAD DE PROTECCIÓN AL CONSUMIDOR Y DEFENSA DE LA COMPETENCIA", "sigla": "ACODECO" },
      { "nombre": "AUTORIDAD DE TURISMO DE PANAMÁ", "sigla": "" },
      { "nombre": "AUTORIDAD DEL TRÁNSITO Y TRANSPORTE TERRESTRE", "sigla": "ATTT" },
      { "nombre": "AUTORIDAD NACIONAL DE ADMINISTRACIÓN DE TIERRAS", "sigla": "ANATI" },
      { "nombre": "AUTORIDAD NACIONAL DE ADUANAS", "sigla": "" },
      { "nombre": "AUTORIDAD NACIONAL DE LOS SERVICIOS PÚBLICOS", "sigla": "ASEP" },
      { "nombre": "AUTORIDAD NACIONAL DE TRANSPARENCIA Y ACCESO A LA INFORMACIÓN", "sigla": "" },
      { "nombre": "AUTORIDAD NACIONAL DEL AMBIENTE", "sigla": "ANAM" },
      { "nombre": "AUTORIDAD NACIONAL PARA LA INNOVACIÓN GUBERNAMENTAL", "sigla": "AIG" },
      { "nombre": "AUTORIDAD PANAMEÑA DE SEGURIDAD DE ALIMENTOS", "sigla": "AUPSA" },
      { "nombre": "CAJA DE SEGURO SOCIAL", "sigla": "CSS" },
      { "nombre": "CENTRO NACIONAL DE ESTUDIOS EN TÉCNICAS DE IMÁGENES MOLECULARES", "sigla": "CENETIM" },
      { "nombre": "CONSEJO DE ADMINISTRACIÓN DEL SISTEMA DE AHORROS Y CAPITALIZACIÓN DE PENSIONES DE LOS SERVIDORES PÚBLICOS", "sigla": "SIACAP" },
      { "nombre": "DIRECCIÓN GENERAL DE CONTRATACIONES PÚBLICAS", "sigla": "" },
      { "nombre": "INSTITUTO CONMEMORATIVO GORGAS DE ESTUDIOS DE LA SALUD", "sigla": "ICGES" },
      { "nombre": "INSTITUTO DE INVESTIGACIONES AGROPECUARIAS DE PANAMÁ", "sigla": "IDIAP" },
      { "nombre": "INSTITUTO NACIONAL DE CULTURA", "sigla": "INAC" },
      { "nombre": "INSTITUTO NACIONAL DE FORMACIÓN PROFESIONAL Y CAPACITACIÓN PARA EL DESARROLLO HUMANO", "sigla": "INADEH" },
      { "nombre": "INSTITUTO NACIONAL DE LA MUJER", "sigla": "INAMU" },
      { "nombre": "INSTITUTO PANAMEÑO AUTÓNOMO COOPERATIVO", "sigla": "IPACOOP" },
      { "nombre": "INSTITUTO PANAMEÑO DE DEPORTES", "sigla": "PANDEPORTES" },
      { "nombre": "INSTITUTO PANAMEÑO DE HABILITACIÓN ESPECIAL", "sigla": "IPHE" },
      { "nombre": "INSTITUTO PARA LA FORMACIÓN Y APROVECHAMIENTO DE RECURSOS HUMANOS", "sigla": "IFARHU" },
      { "nombre": "REGISTRO PÚBLICO DE PANAMÁ", "sigla": "" },
      { "nombre": "SECRETARÍA NACIONAL DE CIENCIA, TECNOLOGÍA E INNOVACIÓN", "sigla": "SENACYT" },
      { "nombre": "SECRETARÍA NACIONAL DE DISCAPACIDAD", "sigla": "SENADIS" },
      { "nombre": "SECRETARÍA NACIONAL DE NIÑEZ, ADOLESCENCIA Y FAMILIA", "sigla": "SENNIAF" },
      { "nombre": "SISTEMA ESTATAL DE RADIO Y TELEVISIÓN", "sigla": "SERTV" },
      { "nombre": "UNIVERSIDAD AUTÓNOMA DE CHIRIQUÍ", "sigla": "UNACHI" },
      { "nombre": "UNIVERSIDAD DE PANAMÁ", "sigla": "UP" },
      { "nombre": "UNIVERSIDAD ESPECIALIZADA DE LAS AMERICAS", "sigla": "UDELAS" },
      { "nombre": "UNIVERSIDAD MARÍTIMA INTERNACIONAL DE PANAMÁ", "sigla": "UMIP" },
      { "nombre": "UNIVERSIDAD TECNOLÓGICA DE PANAMÁ", "sigla": "UTP" },
      { "nombre": "ZONA FRANCA DE BARÚ", "sigla": "" }
    ],
    "EmpresasPublicas": [
      { "nombre": "AEROPUERTO INTERNACIONAL DE TOCUMEN, S. A.", "sigla": "AITSA" },
      { "nombre": "AGENCIA PANAMÁ-PACÍFICO", "sigla": "APP" },
      { "nombre": "AUTORIDAD DEL CANAL DE PANAMÁ", "sigla": "" },
      { "nombre": "AUTORIDAD MARÍTIMA DE PANAMÁ", "sigla": "AMP" },
      { "nombre": "BINGOS NACIONALES", "sigla": "BN" },
      { "nombre": "AUTORIDAD AERONÁUTICA CIVIL", "sigla": "AAC" },
      { "nombre": "AUTORIDAD DE ASEO URBANO Y DOMICILIARIO", "sigla": "AAUD" },
      { "nombre": "EMPRESA DE GENERACIÓN ELÉCTRICA, S. A.", "sigla": "EGESA" },
      { "nombre": "EMPRESA DE TRANSMISIÓN ELÉCTRICA, S. A.", "sigla": "ETESA" },
      { "nombre": "EMPRESA MERCADOS NACIONALES DE LA CADENA DE FRÍO, S. A.", "sigla": "" },
      { "nombre": "EMPRESA NACIONAL DE AUTOPISTAS, S. A.", "sigla": "ENA" },
      { "nombre": "INSTITUTO NACIONAL DE ACUEDUCTOS Y ALCANTARILLADOS NACIONALES", "sigla": "IDAAN" },
      { "nombre": "INSTITUTO DE MERCADEO AGROPECUARIO", "sigla": "IMA" },
      { "nombre": "LOTERÍA NACIONAL DE BENEFICENCIA", "sigla": "LNB" },
      { "nombre": "METRO DE PANAMÁ, S. A.", "sigla": "" },
      { "nombre": "ZONA LIBRE DE COLÓN", "sigla": "" }
    ],
    "IntermediariosFinancieros": [
      { "nombre": "BANCO DE DESARROLLO AGROPECUARIO", "sigla": "BDA" },
      { "nombre": "BANCO HIPOTECARIO NACIONAL", "sigla": "BHN" },
      { "nombre": "BANCO NACIONAL DE PANAMÁ", "sigla": "BANCONAL" },
      { "nombre": "CAJA DE AHORROS", "sigla": "CA" },
      { "nombre": "INSTITUTO DE SEGURO AGROPECUARIO", "sigla": "ISA" },
      { "nombre": "SUPERINTENDENCIA DE BANCOS", "sigla": "" },
      { "nombre": "SUPERINTENDENCIA DE SEGUROS Y REASEGUROS", "sigla": "" },
      { "nombre": "SUPERINTENDENCIA DEL MERCADO DE VALORES", "sigla": "" }
    ]
  },
  "OrganoJudicial": [
    { "nombre": "CORTE SUPREMA DE JUSTICIA", "sigla": "" }
  ],
  "OrganismosEInstitucionesIndependientes": [
    { "nombre": "CONTRALORÍA GENERAL DE LA REPÚBLICA", "sigla": "" },
    { "nombre": "DEFENSORÍA DEL PUEBLO", "sigla": "" },
    { "nombre": "FISCALÍA GENERAL DE CUENTAS", "sigla": "" },
    { "nombre": "FISCALÍA GENERAL ELECTORAL", "sigla": "" },
    { "nombre": "MINISTERIO PÚBLICO", "sigla": "" },
    { "nombre": "PROCURADURÍA GENERAL DE LA NACIÓN", "sigla": "" },
    { "nombre": "INSTITUTO DE MEDICINA LEGAL Y CIENCIAS FORENSES", "sigla": "" },
    { "nombre": "PROCURADURÍA DE LA ADMINISTRACIÓN", "sigla": "" },
    { "nombre": "TRIBUNAL DE CUENTAS", "sigla": "" },
    { "nombre": "TRIBUNAL ELECTORAL", "sigla": "" },
    { "nombre": "TRIBUNAL ADMINISTRATIVO DE CONTRATACIONES PÚBLICAS", "sigla": "" },
    { "nombre": "TRIBUNAL ADMINISTRATIVO TRIBUTARIO", "sigla": "" }
  ]
};

// ==========================================
// 2. DATA GEOGRÁFICA (COMPLETA)
// ==========================================
const UBICACIONES_RAW = [
  {
    "nombre": "Bocas del Toro",
    "distritos": [
      { "nombre": "Bocas del Toro", "corregimientos": [ { "nombre": "Bastimentos" }, { "nombre": "Bocas del Toro (Cabecera)" }, { "nombre": "Cauchero" }, { "nombre": "Punta Laurel" }, { "nombre": "Tierra Oscura" } ] },
      { "nombre": "Changuinola", "corregimientos": [ { "nombre": "Changuinola (Cabecera)" }, { "nombre": "El Empalme" }, { "nombre": "Guabito" }, { "nombre": "Las Tablas" }, { "nombre": "Teribe" }, { "nombre": "Valle del Risco" } ] },
      { "nombre": "Chiriquí Grande", "corregimientos": [ { "nombre": "Chiriquí Grande (Cabecera)" }, { "nombre": "Miramar" }, { "nombre": "Punta Peña" }, { "nombre": "Punta Robalo" }, { "nombre": "Rambala" }, { "nombre": "Bajo del Cedro" } ] },
      { "nombre": "Almirante", "corregimientos": [ { "nombre": "Almirante Cabecera" }, { "nombre": "Barriada Guaymi" }, { "nombre": "Barrio Francés" }, { "nombre": "Nance de Risco" }, { "nombre": "Valle de Aguas Arriba" }, { "nombre": "Valle de Risco" } ] }
    ]
  },
  {
    "nombre": "Chiriquí",
    "distritos": [
      { "nombre": "Alanje", "corregimientos": [ { "nombre": "Alanje (Cabecera)" }, { "nombre": "Canta Gallo" }, { "nombre": "Divala" }, { "nombre": "El Tejar" }, { "nombre": "Guarumal" }, { "nombre": "Nuevo Mexico" }, { "nombre": "Palo Grande" }, { "nombre": "Querevalo" }, { "nombre": "Santo Tomas" } ] },
      { "nombre": "Boquete", "corregimientos": [ { "nombre": "Alto Boquete" }, { "nombre": "Bajo Boquete (Cabecera)" }, { "nombre": "Caldera" }, { "nombre": "Jaramillo" }, { "nombre": "Los Naranjos" }, { "nombre": "Palmira" } ] },
      { "nombre": "Bugaba", "corregimientos": [ { "nombre": "Aserrío de Gariche" }, { "nombre": "Bugaba" }, { "nombre": "Cerro Punta" }, { "nombre": "El Bongo" }, { "nombre": "Gomez" }, { "nombre": "La Concepcion (Cabecera)" }, { "nombre": "La Estrella" }, { "nombre": "San Andres" }, { "nombre": "Santa Marta" }, { "nombre": "Santa Rosa" }, { "nombre": "Santo Domingo" }, { "nombre": "Sortova" }, { "nombre": "Volcan" } ] },
      { "nombre": "Barú", "corregimientos": [ { "nombre": "Baco" }, { "nombre": "Limones" }, { "nombre": "Progreso" }, { "nombre": "Puerto Armuelles (Cabecera)" }, { "nombre": "Rodolfo Aguilar Delgado" } ] },
      { "nombre": "Boquerón", "corregimientos": [ { "nombre": "Bagala" }, { "nombre": "Boquerón (Cabecera)" }, { "nombre": "Cordillera" }, { "nombre": "Guabal" }, { "nombre": "Guayabal" }, { "nombre": "Paraiso" }, { "nombre": "Pedregal" }, { "nombre": "Tijeras" } ] },
      { "nombre": "Tole", "corregimientos": [ { "nombre": "Bella Vista" }, { "nombre": "Cerro Viejo" }, { "nombre": "El Cristo" }, { "nombre": "Justo Fidel Palacios" }, { "nombre": "Lajas de Tole" }, { "nombre": "Potrero de Caña" }, { "nombre": "Quebrada de Piedra" }, { "nombre": "Tole (Cabecera)" }, { "nombre": "Veladero" } ] },
      { "nombre": "David", "corregimientos": [ { "nombre": "Bijagual" }, { "nombre": "Chiriquí" }, { "nombre": "Cochea" }, { "nombre": "David (Cabecera)" }, { "nombre": "Guaca" }, { "nombre": "Las Lomas" }, { "nombre": "Pedregal" }, { "nombre": "San Carlos" }, { "nombre": "San Pablo Nuevo" }, { "nombre": "San Pablo Viejo" } ] },
      { "nombre": "San Lorenzo", "corregimientos": [ { "nombre": "Boca Chica" }, { "nombre": "Boca del Monte" }, { "nombre": "Horconcitos (Cabecera)" }, { "nombre": "San Juan" }, { "nombre": "San Lorenzo" } ] },
      { "nombre": "Renacimiento", "corregimientos": [ { "nombre": "Breñon" }, { "nombre": "Cañas Gordas" }, { "nombre": "Dominical" }, { "nombre": "Monte Lirio" }, { "nombre": "Plaza Caisan" }, { "nombre": "Rio Sereno (Cabecera)" }, { "nombre": "Santa Clara" }, { "nombre": "Santa Cruz" } ] },
      { "nombre": "Dolega", "corregimientos": [ { "nombre": "Dolega (Cabecera)" }, { "nombre": "Dos Rios" }, { "nombre": "Los Algarrrobos" }, { "nombre": "Los Anastacios" }, { "nombre": "Potrerillos" }, { "nombre": "Potrerillos Abajo" }, { "nombre": "Rovira" }, { "nombre": "Tinajas" } ] },
      { "nombre": "Remedios", "corregimientos": [ { "nombre": "El Nancito" }, { "nombre": "El Porvenir" }, { "nombre": "El Puerto" }, { "nombre": "Remedios (Cabecera)" }, { "nombre": "Santa Lucia" } ] },
      { "nombre": "Gualaca", "corregimientos": [ { "nombre": "Gualaca (Cabecera)" }, { "nombre": "Hornito" }, { "nombre": "Los Angeles" }, { "nombre": "Paja de Sombrero" }, { "nombre": "Rincon" } ] },
      { "nombre": "San Felix", "corregimientos": [ { "nombre": "Juay" }, { "nombre": "Lajas Adentro" }, { "nombre": "Las Lajas (Cabecera)" }, { "nombre": "San Felix" }, { "nombre": "Santa Cruz" } ] }
    ]
  },
  {
    "nombre": "Coclé",
    "distritos": [
      { "nombre": "Aguadulce", "corregimientos": [ { "nombre": "Aguadulce (Cabecera)" }, { "nombre": "Barrios Unidos" }, { "nombre": "El Cristo" }, { "nombre": "El Roble" }, { "nombre": "Pocri" } ] },
      { "nombre": "Anton", "corregimientos": [ { "nombre": "Anton (Cabecera)" }, { "nombre": "Caballero" }, { "nombre": "Cabuya" }, { "nombre": "El Chiru" }, { "nombre": "El Retiro" }, { "nombre": "El Valle" }, { "nombre": "Juan Diaz" }, { "nombre": "Rio Hato" }, { "nombre": "San Juan de Dios" }, { "nombre": "Santa Rita" } ] },
      { "nombre": "Penonome", "corregimientos": [ { "nombre": "Cañaveral" }, { "nombre": "Chiguiri Arriba" }, { "nombre": "Cocle" }, { "nombre": "El Coco" }, { "nombre": "Pajonal" }, { "nombre": "Penonome (Cabecera)" }, { "nombre": "Rio Grande" }, { "nombre": "Rio Indio" }, { "nombre": "Toabre" }, { "nombre": "Tulu" } ] },
      { "nombre": "Nata", "corregimientos": [ { "nombre": "Capellania" }, { "nombre": "El Caño" }, { "nombre": "Guzman" }, { "nombre": "Las Huacas" }, { "nombre": "Nata (Cabecera)" }, { "nombre": "Toza" } ] },
      { "nombre": "Ola", "corregimientos": [ { "nombre": "El Cope" }, { "nombre": "El Palmar" }, { "nombre": "El Picacho" }, { "nombre": "La Pava" }, { "nombre": "Ola (Cabecera)" } ] },
      { "nombre": "La Pintada", "corregimientos": [ { "nombre": "El Harino" }, { "nombre": "El Potrero" }, { "nombre": "La Pintada (Cabecera)" }, { "nombre": "Las Lomas" }, { "nombre": "Llano Grande" }, { "nombre": "Piedras Gordas" } ] }
    ]
  },
  {
    "nombre": "Colón",
    "distritos": [
      { "nombre": "Chagres", "corregimientos": [ { "nombre": "Achiote" }, { "nombre": "El Guabo" }, { "nombre": "La Encantada" }, { "nombre": "Nuevo Chagres (Cabecera)" }, { "nombre": "Palmas Bellas" }, { "nombre": "Piña" }, { "nombre": "Salud" } ] },
      { "nombre": "Colón", "corregimientos": [ { "nombre": "Barrio Norte" }, { "nombre": "Barrio Sur" }, { "nombre": "Buena Vista" }, { "nombre": "Cativa" }, { "nombre": "Ciricito" }, { "nombre": "Cristóbal" }, { "nombre": "Cristóbal Este" }, { "nombre": "Escobal" }, { "nombre": "Limón" }, { "nombre": "Nueva Providencia" }, { "nombre": "Puerto Pilón" }, { "nombre": "Sabanitas" }, { "nombre": "Salamanca" }, { "nombre": "San Juan" }, { "nombre": "Santa Rosa" } ] },
      { "nombre": "Portobelo", "corregimientos": [ { "nombre": "Cacique" }, { "nombre": "Garrote" }, { "nombre": "Isla Grande" }, { "nombre": "Maria Chiquita" }, { "nombre": "Portobelo (Cabecera)" } ] },
      { "nombre": "Donoso", "corregimientos": [ { "nombre": "Coclé del Norte" }, { "nombre": "El Guasimo" }, { "nombre": "Gobea" }, { "nombre": "Miguel de La Borda (Cabecera)" }, { "nombre": "Rio Indio" }, { "nombre": "San Jose del General" } ] },
      { "nombre": "Santa Isabel", "corregimientos": [ { "nombre": "Cuango" }, { "nombre": "Miramar" }, { "nombre": "Nombre de Dios" }, { "nombre": "Palenque (Cabecera)" }, { "nombre": "Palmira" }, { "nombre": "Playa Chiquita" }, { "nombre": "Santa Isabel" }, { "nombre": "Viento Frio" } ] }
    ]
  },
  {
    "nombre": "Comarca Kuna Yala",
    "distritos": [
      { "nombre": "Comarca Kuna Yala", "corregimientos": [ { "nombre": "Ailigandi" }, { "nombre": "Nargana (Cabecera)" }, { "nombre": "Puerto Obaldia" }, { "nombre": "Tubuala" } ] }
    ]
  },
  {
    "nombre": "Darién",
    "distritos": [
      { "nombre": "Pinogana", "corregimientos": [ { "nombre": "Boca de Cupe" }, { "nombre": "Comarca Kuna de Wargandi" }, { "nombre": "El Real de Santa Maria (Cabecera)" }, { "nombre": "Meteti" }, { "nombre": "Paya" }, { "nombre": "Pinogana" }, { "nombre": "Pucuro" }, { "nombre": "Yape" }, { "nombre": "Yaviza" } ] },
      { "nombre": "Chepigana", "corregimientos": [ { "nombre": "Camoganti" }, { "nombre": "Chepigana" }, { "nombre": "Garachine" }, { "nombre": "Jaque" }, { "nombre": "La Palma (Cabecera)" }, { "nombre": "Puerto Piña" }, { "nombre": "Sambu" }, { "nombre": "Seteganti" }, { "nombre": "Taimati" }, { "nombre": "Tucuti" } ] },
      { "nombre": "Santa Fe", "corregimientos": [ { "nombre": "Agua Fria" }, { "nombre": "Cucunati" }, { "nombre": "Rio Congo" }, { "nombre": "Rio Congo Arriba" }, { "nombre": "Rio Iglesias" }, { "nombre": "Santa Fe" }, { "nombre": "Zapallal" } ] }
    ]
  },
  {
    "nombre": "Herrera",
    "distritos": [
      { "nombre": "Parita", "corregimientos": [ { "nombre": "Cabuya" }, { "nombre": "Llano de La Cruz" }, { "nombre": "Los Castillos" }, { "nombre": "Paris" }, { "nombre": "Parita (Cabecera)" }, { "nombre": "Portobelillo" }, { "nombre": "Potuga" } ] },
      { "nombre": "Los Pozos", "corregimientos": [ { "nombre": "Capuri" }, { "nombre": "El Calabacito" }, { "nombre": "El Cedro" }, { "nombre": "La Arena" }, { "nombre": "La Pitalosa" }, { "nombre": "Las Llanas" }, { "nombre": "Los Cerritos" }, { "nombre": "Los Cerros de Paja" }, { "nombre": "Los Pozos (Cabecera)" } ] },
      { "nombre": "Ocu", "corregimientos": [ { "nombre": "Cerro Largo" }, { "nombre": "El Tijera" }, { "nombre": "Llano Grande" }, { "nombre": "Los Llanos" }, { "nombre": "Menchaca" }, { "nombre": "Ocu (Cabecera)" }, { "nombre": "Peñas Chatas" } ] },
      { "nombre": "Las Minas", "corregimientos": [ { "nombre": "Chepo" }, { "nombre": "Chumical" }, { "nombre": "El Toro" }, { "nombre": "Las Minas (Cabecera)" }, { "nombre": "Leones" }, { "nombre": "Quebrada del Rosario" }, { "nombre": "Quebrada El Ciprian" } ] },
      { "nombre": "Chitre", "corregimientos": [ { "nombre": "Chitre (Cabecera)" }, { "nombre": "La Arena" }, { "nombre": "Llano Bonito" }, { "nombre": "Monagrillo" }, { "nombre": "San Juan Bautista" } ] },
      { "nombre": "Santa Maria", "corregimientos": [ { "nombre": "Chupampa" }, { "nombre": "El Limon" }, { "nombre": "El Rincon" }, { "nombre": "Los Canelos" }, { "nombre": "Santa Maria (Cabecera)" } ] },
      { "nombre": "Pese", "corregimientos": [ { "nombre": "El Barrero" }, { "nombre": "El Ciruelo" }, { "nombre": "El Pajaro" }, { "nombre": "El Pedregoso" }, { "nombre": "Las Cabras" }, { "nombre": "Pese (Cabecera)" }, { "nombre": "Rincón Hondo" }, { "nombre": "Sabanagrande" } ] }
    ]
  },
  {
    "nombre": "Los Santos",
    "distritos": [
      { "nombre": "Los Santos", "corregimientos": [ { "nombre": "Agua Buena" }, { "nombre": "El Guasimo" }, { "nombre": "La Colorada" }, { "nombre": "La Espigadilla" }, { "nombre": "La Villa Delos Santos (Cabece" }, { "nombre": "Las Cruces" }, { "nombre": "Las Guabas" }, { "nombre": "Llano Largo" }, { "nombre": "Sabanagrande" }, { "nombre": "Santa Ana" }, { "nombre": "Tres Quebradas" }, { "nombre": "Villa Lourdes" } ] },
      { "nombre": "Tonosi", "corregimientos": [ { "nombre": "Altos de Guera" }, { "nombre": "Cambutal" }, { "nombre": "Cañas" }, { "nombre": "El Bebedero" }, { "nombre": "El Cacao" }, { "nombre": "El Cortezo" }, { "nombre": "Flores" }, { "nombre": "Guanico" }, { "nombre": "Isla de Caqas" }, { "nombre": "La Tronosa" }, { "nombre": "Tonosi (Cabecera)" } ] },
      { "nombre": "Macaracas", "corregimientos": [ { "nombre": "Bahía Honda" }, { "nombre": "Bajos de Guera" }, { "nombre": "Chupa" }, { "nombre": "Corozal" }, { "nombre": "El Cedro" }, { "nombre": "Espino Amarillo" }, { "nombre": "La Mesa" }, { "nombre": "Las Palmas" }, { "nombre": "Llano de Piedra" }, { "nombre": "Macaracas (Cabecera)" }, { "nombre": "Mogollon" } ] },
      { "nombre": "Las Tablas", "corregimientos": [ { "nombre": "Bajo Corral" }, { "nombre": "Bayano" }, { "nombre": "El Carate" }, { "nombre": "El Cocal" }, { "nombre": "El Manantial" }, { "nombre": "El Muñoz" }, { "nombre": "El Pedregoso" }, { "nombre": "La Laja" }, { "nombre": "La Miel" }, { "nombre": "La Palma" }, { "nombre": "La Tiza" }, { "nombre": "Las Palmitas" }, { "nombre": "Las Tablas (Cabecera)" }, { "nombre": "Las Tablas Abajo" }, { "nombre": "Nuario" }, { "nombre": "Palmira" }, { "nombre": "Peña Blanca" }, { "nombre": "Rio Hondo" }, { "nombre": "San Jose" }, { "nombre": "San Miguel" }, { "nombre": "Santo Domingo" }, { "nombre": "Sesteadero" }, { "nombre": "Valle Rico" }, { "nombre": "Valleriquito" } ] },
      { "nombre": "Pocri", "corregimientos": [ { "nombre": "El Cañafistulo" }, { "nombre": "Lajamina" }, { "nombre": "Paraiso" }, { "nombre": "Paritilla" }, { "nombre": "Pocri" } ] },
      { "nombre": "Guarare", "corregimientos": [ { "nombre": "El Espinal" }, { "nombre": "El Hato" }, { "nombre": "El Macano" }, { "nombre": "Guarare (Cabecera)" }, { "nombre": "Guarare Arriba" }, { "nombre": "La Enea" }, { "nombre": "La Pasera" }, { "nombre": "Las Trancas" }, { "nombre": "Llano Abajo" }, { "nombre": "Perales" } ] },
      { "nombre": "Pedasi", "corregimientos": [ { "nombre": "Los Asientos" }, { "nombre": "Mariabe" }, { "nombre": "Oria Arriba" }, { "nombre": "Pedasi (Cabecera)" }, { "nombre": "Purio" } ] }
    ]
  },
  {
    "nombre": "Panamá",
    "distritos": [
      { "nombre": "San Miguelito", "corregimientos": [ { "nombre": "Amelia Denis de Icaza" }, { "nombre": "Arnulfo Arias" }, { "nombre": "Belisario Frias" }, { "nombre": "Belisario Porras" }, { "nombre": "Jose Domingo Espinar" }, { "nombre": "Mateo Iturralde" }, { "nombre": "Omar Torrijos" }, { "nombre": "Rufina Alfaro" }, { "nombre": "Victoriano Lorenzo" } ] },
      { "nombre": "Panamá", "corregimientos": [ { "nombre": "San Felipe" }, { "nombre": "El Chorrillo" }, { "nombre": "Santa Ana" }, { "nombre": "La Exposicion O Calidonia" }, { "nombre": "Curundu" }, { "nombre": "Betania" }, { "nombre": "Bella Vista" }, { "nombre": "Pueblo Nuevo" }, { "nombre": "San Francisco" }, { "nombre": "Parque Lefevre" }, { "nombre": "Rio Abajo" }, { "nombre": "Juan Diaz" }, { "nombre": "Pedregal" }, { "nombre": "Ancon" }, { "nombre": "Chilibre" }, { "nombre": "Las Cumbres" }, { "nombre": "Pacora" }, { "nombre": "San Martin" }, { "nombre": "Tocumen" }, { "nombre": "Las Mañanitas" }, { "nombre": "24 de Diciembre" }, { "nombre": "Ernesto Cordoba Campos" } ] },
      { "nombre": "Chiman", "corregimientos": [ { "nombre": "Brujas" }, { "nombre": "Chiman (Cabecera)" }, { "nombre": "Gonzalo Vasquez" }, { "nombre": "Pasiga" }, { "nombre": "Union Santeña" } ] },
      { "nombre": "Chepo", "corregimientos": [ { "nombre": "Cañita" }, { "nombre": "Chepillo" }, { "nombre": "Chepo (Cabecera)" }, { "nombre": "Comarca Kuna de Madungandi" }, { "nombre": "El Llano" }, { "nombre": "Las Margaritas" }, { "nombre": "Santa Cruz de Chinina" }, { "nombre": "Torti" } ] },
      { "nombre": "Balboa", "corregimientos": [ { "nombre": "La Ensenada" }, { "nombre": "La Esmeralda" }, { "nombre": "La Guinea" }, { "nombre": "Pedro Gonzalez" }, { "nombre": "Saboga" }, { "nombre": "San Miguel (Cabecera)" } ] },
      { "nombre": "Taboga", "corregimientos": [ { "nombre": "Otoque Occidente" }, { "nombre": "Otoque Oriente" }, { "nombre": "Taboga (Cabecera)" } ] }
    ]
  },
  {
    "nombre": "Panamá Oeste",
    "distritos": [
      { "nombre": "La Chorrera", "corregimientos": [ { "nombre": "Amador" }, { "nombre": "Arosemena" }, { "nombre": "Barrio Balboa" }, { "nombre": "Barrio Colón" }, { "nombre": "El Arado" }, { "nombre": "El Coco" }, { "nombre": "Feuillet" }, { "nombre": "Guadalupe" }, { "nombre": "Herrera" }, { "nombre": "Hurtado" }, { "nombre": "Iturralde" }, { "nombre": "La Represa" }, { "nombre": "Los Diaz" }, { "nombre": "Mendoza" }, { "nombre": "Obaldia" }, { "nombre": "Playa Leona" }, { "nombre": "Puerto Caimito" }, { "nombre": "Santa Rita" } ] },
      { "nombre": "Arraiján", "corregimientos": [ { "nombre": "Arraiján (Cabecera)" }, { "nombre": "Burunga" }, { "nombre": "Cerro Silvestre" }, { "nombre": "Juan Demóstenes Arosemena" }, { "nombre": "Nuevo Emperador" }, { "nombre": "Santa Clara" }, { "nombre": "Veracruz" }, { "nombre": "Vista Alegre" } ] },
      { "nombre": "Chame", "corregimientos": [ { "nombre": "Bejuco" }, { "nombre": "Buenos Aires" }, { "nombre": "Cabuya" }, { "nombre": "Chame (Cabecera)" }, { "nombre": "Chica" }, { "nombre": "El Líbano" }, { "nombre": "Las Lajas" }, { "nombre": "Nueva Gorgona" }, { "nombre": "Punta Chame" }, { "nombre": "Sajalices" }, { "nombre": "Sora" } ] },
      { "nombre": "Capira", "corregimientos": [ { "nombre": "Caimito" }, { "nombre": "Campana" }, { "nombre": "Capira (Cabecera)" }, { "nombre": "Cermeño" }, { "nombre": "Ciri De Los Sotos" }, { "nombre": "Ciri Grande" }, { "nombre": "El Cacao" }, { "nombre": "La Trinidad" }, { "nombre": "Las Ollas Arriba" }, { "nombre": "Lídice" }, { "nombre": "Santa Rosa" }, { "nombre": "Villa Carmen" }, { "nombre": "Villa Rosario" } ] },
      { "nombre": "San Carlos", "corregimientos": [ { "nombre": "El Espino" }, { "nombre": "El Higo" }, { "nombre": "Guayabito" }, { "nombre": "La Ermita" }, { "nombre": "La Laguna" }, { "nombre": "Las Uvas" }, { "nombre": "Los Llanitos" }, { "nombre": "San Carlos (Cabecera)" }, { "nombre": "San Jose" } ] }
    ]
  },
  {
    "nombre": "Veraguas",
    "distritos": [
      { "nombre": "Las Palmas", "corregimientos": [ { "nombre": "Altamira" }, { "nombre": "Cerro De Casa" }, { "nombre": "Corozal" }, { "nombre": "El Maria" }, { "nombre": "El Prado" }, { "nombre": "El Rincon" }, { "nombre": "Las Palmas (Cabecera)" }, { "nombre": "Lola" }, { "nombre": "Pixvae" }, { "nombre": "Puerto Vidal" }, { "nombre": "San Martin De Porres" }, { "nombre": "Vigui" }, { "nombre": "Zapotillo" } ] },
      { "nombre": "Montijo", "corregimientos": [ { "nombre": "Arenas" }, { "nombre": "Cebaco" }, { "nombre": "Costa Hermosa" }, { "nombre": "El Pilon" }, { "nombre": "Gobernadora" }, { "nombre": "La Garceana" }, { "nombre": "Leones" }, { "nombre": "Montijo (Cabecera)" }, { "nombre": "Tebario" }, { "nombre": "Union Del Norte" } ] },
      { "nombre": "Mariato", "corregimientos": [ { "nombre": "Arenas" }, { "nombre": "El Cacao" }, { "nombre": "Llano De Catival O Mariato (Cabecera)" }, { "nombre": "Quebro" }, { "nombre": "Tebario" } ] },
      { "nombre": "Atalaya", "corregimientos": [ { "nombre": "Atalaya (Cabecera)" }, { "nombre": "El Barrito" }, { "nombre": "La Carrillo" }, { "nombre": "La Montañuela" }, { "nombre": "San Antonio" } ] },
      { "nombre": "Sona", "corregimientos": [ { "nombre": "Bahia Honda" }, { "nombre": "Calidonia" }, { "nombre": "Cative" }, { "nombre": "El Marañon" }, { "nombre": "Guarumal" }, { "nombre": "La Soledad" }, { "nombre": "Quebrada De Oro" }, { "nombre": "Rio Grande" }, { "nombre": "Rodeo Viejo" }, { "nombre": "Sona (Cabecera)" } ] },
      { "nombre": "Calobre", "corregimientos": [ { "nombre": "Barnizal" }, { "nombre": "Calobre (Cabecera)" }, { "nombre": "Chitra" }, { "nombre": "El Cocla" }, { "nombre": "El Potrero" }, { "nombre": "La Laguna" }, { "nombre": "La Raya De Calobre" }, { "nombre": "La Tetilla" }, { "nombre": "La Yeguada" }, { "nombre": "Las Guias" }, { "nombre": "Monjaras" }, { "nombre": "San Jose" } ] },
      { "nombre": "La Meza", "corregimientos": [ { "nombre": "Bisvalles" }, { "nombre": "Boro" }, { "nombre": "La Mesa (Cabecera)" }, { "nombre": "Llano Grande" }, { "nombre": "Los Milagros" }, { "nombre": "San Bartolo" } ] },
      { "nombre": "Santa Fe", "corregimientos": [ { "nombre": "Calovebora" }, { "nombre": "El Alto" }, { "nombre": "El Cuay" }, { "nombre": "El Pantano" }, { "nombre": "Gatu O Gatucito" }, { "nombre": "Rio Luis" }, { "nombre": "Santa Fe (Cabecera)" } ] },
      { "nombre": "Santiago", "corregimientos": [ { "nombre": "Canto Del Llano" }, { "nombre": "Carlos Santana Avila" }, { "nombre": "Edwin Fabrega" }, { "nombre": "La Colorada" }, { "nombre": "La Peña" }, { "nombre": "La Raya De Santa Maria" }, { "nombre": "Los Algarrobos" }, { "nombre": "Ponuga" }, { "nombre": "San Martin De Porres" }, { "nombre": "San Pedro Del Espino" }, { "nombre": "Santiago (Cabecera)" }, { "nombre": "Urraca" } ] },
      { "nombre": "Cañazas", "corregimientos": [ { "nombre": "Cañazas (Cabecera)" }, { "nombre": "Cerro Plata" }, { "nombre": "El Aromillo" }, { "nombre": "El Picador" }, { "nombre": "Las Cruces" }, { "nombre": "Los Valles" }, { "nombre": "San Jose" }, { "nombre": "San Marcelo" } ] },
      { "nombre": "Rio De Jesus", "corregimientos": [ { "nombre": "Catorce De Noviembre" }, { "nombre": "Las Huacas" }, { "nombre": "Los Castillos" }, { "nombre": "Rio De Jesus (Cabecera)" }, { "nombre": "Utira" } ] },
      { "nombre": "San Francisco", "corregimientos": [ { "nombre": "Corral Falso" }, { "nombre": "Los Hatillos" }, { "nombre": "Remance" }, { "nombre": "San Francisco (Cabecera)" }, { "nombre": "San Jose" }, { "nombre": "San Juan" } ] }
    ]
  }
];

async function main() {
  console.log('🌱 Iniciando siembra de datos MAESTRA con POBLADOS...');

  // 1. Prestaciones
  const prestaciones = [
    { nombre_prestacion: 'Salarios Retenidos' },
    { nombre_prestacion: 'Vacaciones Proporcionales' },
    { nombre_prestacion: 'Décimo Tercer Mes' },
    { nombre_prestacion: 'Prima de Antigüedad' },
    { nombre_prestacion: 'Bonificaciones' },
    { nombre_prestacion: 'Viáticos' },
    { nombre_prestacion: 'Otros' },
  ];
  for (const p of prestaciones) {
    await prisma.tipo_prestacion.createMany({ data: [p], skipDuplicates: true });
  }

  // 2. Archivos
  const archivos = [
    { nombre_tipo: 'Cédula de Identidad' },
    { nombre_tipo: 'Resolución de Nombramiento' },
    { nombre_tipo: 'Certificación de Carrera' },
    { nombre_tipo: 'Carta Laboral' },
    { nombre_tipo: 'Poder Especial' },
    { nombre_tipo: 'Otros' }
  ];
  for (const a of archivos) {
    await prisma.tipo_archivo.createMany({ data: [a], skipDuplicates: true });
  }

  // 3. GEOGRAFÍA (Generación de IDs secuencial)
  console.log('... Sembrando Provincias, Distritos, Corregimientos y Poblados');

  let provId = 1;
  let distIdGlobal = 100;
  let corrIdGlobal = 1000;
  let pobIdGlobal = 10000; // Nuevo contador para Poblados

  for (const prov of UBICACIONES_RAW) {
    const pid = provId++;
    
    // Provincia
    await prisma.provincia.upsert({
      where: { id_provincia: pid },
      update: { nombre_provincia: prov.nombre },
      create: { id_provincia: pid, nombre_provincia: prov.nombre }
    });

    if (prov.distritos) {
      for (const dist of prov.distritos) {
        const did = distIdGlobal++;
        
        // Distrito
        await prisma.distrito.upsert({
          where: { id_distrito: did },
          update: { nombre_distrito: dist.nombre, id_provincia: pid },
          create: { id_distrito: did, nombre_distrito: dist.nombre, id_provincia: pid }
        });

        if (dist.corregimientos) {
          for (const corr of dist.corregimientos) {
            const cid = corrIdGlobal++;
            
            // Corregimiento
            await prisma.corregimiento.upsert({
              where: { id_corregimiento: cid },
              update: { nombre_corregimiento: corr.nombre, id_distrito: did },
              create: { id_corregimiento: cid, nombre_corregimiento: corr.nombre, id_distrito: did }
            });

            // --- NUEVO: CREAR UN POBLADO POR DEFECTO PARA CADA CORREGIMIENTO ---
            // Como no tenemos la lista de poblados, creamos uno llamado "Centro" o el mismo nombre
            const pobId = pobIdGlobal++;
            await prisma.poblado.upsert({
              where: { id_poblado: pobId },
              update: { nombre_poblado: `${corr.nombre} (Centro)`, id_corregimiento: cid },
              create: { id_poblado: pobId, nombre_poblado: `${corr.nombre} (Centro)`, id_corregimiento: cid }
            });
          }
        }
      }
    }
  }

  // 4. INSTITUCIONES (Corrección de tipo 'any' para evitar error)
  console.log('... Sembrando Instituciones y Sectores');
  
  let sectorCounter = 1;
  
  for (const [key, value] of Object.entries(INSTITUCIONES_RAW)) {
    if (Array.isArray(value)) {
      const sectorId = sectorCounter++;
      await prisma.sector_publico.upsert({
        where: { id_sector: sectorId },
        update: { nombre_sector: key },
        create: { id_sector: sectorId, nombre_sector: key }
      });

      for (const inst of value as any[]) {
         const existing = await prisma.institucion.findFirst({ where: { nombre_institucion: inst.nombre }});
         if (!existing) {
           await prisma.institucion.create({
             data: {
               nombre_institucion: inst.nombre,
               siglas_institucion: inst.sigla,
               id_sector: sectorId
             }
           });
         }
      }
    } 
    // CORRECCIÓN CRÍTICA: Aseguramos que 'value' sea objeto y no nulo
    else if (typeof value === 'object' && value !== null) {
      const subCategories = value as Record<string, any>;
      for (const [subKey, subValue] of Object.entries(subCategories)) {
        const sectorId = sectorCounter++;
        const sectorName = `${key} - ${subKey}`;

        await prisma.sector_publico.upsert({
          where: { id_sector: sectorId },
          update: { nombre_sector: sectorName },
          create: { id_sector: sectorId, nombre_sector: sectorName }
        });

        for (const inst of subValue as any[]) {
           const existing = await prisma.institucion.findFirst({ where: { nombre_institucion: inst.nombre }});
           if (!existing) {
             await prisma.institucion.create({
               data: {
                 nombre_institucion: inst.nombre,
                 siglas_institucion: inst.sigla,
                 id_sector: sectorId
               }
             });
           }
        }
      }
    }
  }

  // 5. Institución Genérica
  const sectorGen = await prisma.sector_publico.upsert({
      where: { id_sector: 999 }, update: {}, create: { id_sector: 999, nombre_sector: 'GENÉRICO' }
  });
  await prisma.institucion.upsert({
    where: { id_institucion: 1 },
    update: {},
    create: { id_institucion: 1, nombre_institucion: 'OTRA / NO ENCONTRADA', id_sector: 999 }
  });

  // 6. Admin User
  console.log('... Creando Admin');
  const hash = await bcrypt.hash('password', 10);
  
  await prisma.cargo.upsert({ where: { id_cargo: 1 }, update: {}, create: { id_cargo: 1, nombre_cargo: 'Admin' }});
  
  await prisma.oficina.upsert({ where: { id_oficina: 1 }, update: {}, create: { id_oficina: 1, nombre_oficina: 'Sede', id_provincia: 1 }});

  await prisma.usuario_interno.upsert({
    where: { correo_usuario_i: 'admin@test.com' },
    update: { password_usuario: hash },
    create: {
      correo_usuario_i: 'admin@test.com',
      nombre_usuario_i: 'Admin',
      apellido_usuario_i: 'User',
      password_usuario: hash,
      status_usuario_i: true,
      id_cargo: 1,
      id_oficina: 1
    }
  });

  console.log('✅ SEED TERMINADO CORRECTAMENTE');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });