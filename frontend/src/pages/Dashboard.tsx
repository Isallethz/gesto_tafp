import { useState } from 'react';
import FormularioPrestacionesFinales from '../components/FormularioPrestacionesFinales';
import FormularioApelacion from '../components/FormularioApelacion';
import logoSimple from '../assets/logo_simple.svg'; 

export default function Dashboard() {
  // Estados de navegación
  const [vistaActual, setVistaActual] = useState('MENU');

  // Función para volver al menú principal
  const volverAlMenu = () => setVistaActual('MENU');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* BARRA SUPERIOR (NAVBAR) */}
      <nav className="bg-slate-900 text-white p-4 shadow-lg sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          
          {/* LOGO Y TÍTULO */}
          <div className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition" onClick={volverAlMenu}>
            {/* 2. AQUÍ REEMPLAZAMOS LA "G" POR TU SVG */}
            <img 
              src={logoSimple} 
              alt="Logo TAFP" 
              className="w-12 h-12 object-contain drop-shadow-md bg-white rounded-full p-1" 
            />
            
            <div>
              <h1 className="text-xl font-bold tracking-wide">GESTOR_TAFP</h1>
              <p className="text-xs text-slate-400">Tribunal Administrativo de la Función Pública</p>
            </div>
          </div>

          <button className="text-sm font-bold bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg transition border border-slate-700">
            Cerrar Sesión
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6">
        
        {/* =======================================================
            VISTA 1: EL MENÚ PRINCIPAL (LAS TARJETAS)
           ======================================================= */}
        {vistaActual === 'MENU' && (
          <div className="animate-fade-in-up">
            <header className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-slate-800 mb-2">Bienvenido al Sistema de Gestión</h2>
              <p className="text-slate-500">Seleccione el tipo de trámite que desea iniciar hoy.</p>
            </header>

            {/* GRID DE TARJETAS */}
            <div className="grid md:grid-cols-3 gap-6">
              
              {/* TARJETA 1: PRESTACIONES FINALES */}
              <div 
                onClick={() => setVistaActual('PRESTACIONES')}
                className="bg-white p-6 rounded-xl shadow-md cursor-pointer border-t-4 border-blue-600 hover:shadow-xl hover:-translate-y-1 transition-all group"
              >
                <div className="bg-blue-50 w-14 h-14 rounded-full flex items-center justify-center text-3xl mb-4 group-hover:bg-blue-100 transition">
                  💰
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-blue-700">Prestaciones Finales</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Solicitud de pago de vacaciones, décimos y bonificaciones adeudadas.
                </p>
                <span className="inline-block mt-4 text-blue-600 text-sm font-bold group-hover:underline">Iniciar Trámite →</span>
              </div>

              {/* TARJETA 2: RECURSO DE APELACIÓN */}
              <div 
                onClick={() => setVistaActual('APELACION')}
                className="bg-white p-6 rounded-xl shadow-md cursor-pointer border-t-4 border-orange-500 hover:shadow-xl hover:-translate-y-1 transition-all group"
              >
                <div className="bg-orange-50 w-14 h-14 rounded-full flex items-center justify-center text-3xl mb-4 group-hover:bg-orange-100 transition">
                  ⚖️
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-orange-700">Recurso de Apelación</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Interponer recursos ante la Sala Unitaria sobre acciones de recursos humanos.
                </p>
                <span className="inline-block mt-4 text-orange-600 text-sm font-bold group-hover:underline">Llenar Formulario →</span>
              </div>

              {/* TARJETA 3: CONSULTAS */}
              <div className="bg-white p-6 rounded-xl shadow-md cursor-not-allowed border-t-4 border-purple-500 opacity-60 relative">
                <span className="absolute top-3 right-3 bg-slate-200 text-slate-600 text-xs font-bold px-2 py-1 rounded">PRONTO</span>
                <div className="bg-purple-50 w-14 h-14 rounded-full flex items-center justify-center text-3xl mb-4">
                  🔍
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-2">Consultar Expediente</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                  Verifique el estatus y documentos de los casos ingresados.
                </p>
              </div>

            </div>
          </div>
        )}

        {/* VISTA 2: FORMULARIO PRESTACIONES */}
        {vistaActual === 'PRESTACIONES' && (
          <FormularioPrestacionesFinales onVolver={volverAlMenu} />
        )}

        {/* VISTA 3: FORMULARIO APELACIÓN */}
        {vistaActual === 'APELACION' && (
          <FormularioApelacion onVolver={volverAlMenu} />
        )}

      </main>
    </div>
  );
}