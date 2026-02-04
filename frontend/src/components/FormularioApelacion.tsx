import { useState, useEffect, useMemo } from 'react';
import FirmaDigital from './FirmaDigital';

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================
export default function FormularioApelacion({ onVolver }: { onVolver: () => void }) {
  // --- ESTADOS DE DATOS (CATÁLOGOS) ---
  const [ubicacionesData, setUbicacionesData] = useState<any[]>([]);
  const [institucionesData, setInstitucionesData] = useState<any>({});
  const [loading, setLoading] = useState(true);

  // --- ESTADOS DEL FORMULARIO ---
  const [personal, setPersonal] = useState({ 
    nombre: '', apellido: '', cedula: '', telefono: '', correo: '',
    id_provincia: '', id_distrito: '', id_corregimiento: '',
    direccion_especifica: '' // <--- Texto libre para Poblado/Dirección
  });
  
  const [tieneAbogado, setTieneAbogado] = useState(false);
  const [abogado, setAbogado] = useState({ nombre: '', idoneidad: '', cedula: '', telefono: '', correo: '' });
  
  // Datos del Acto Impugnado
  const [emisor, setEmisor] = useState({ entidad: '', nombre: '', cargo: '' });
  
  // Datos Laborales
  const [laboral, setLaboral] = useState({ fechaInicio: '', posicion: '', esPermanente: 'NO' });
  
  // Checks de acciones (Multiple)
  const [acciones, setAcciones] = useState<string[]>([]);
  
  const [sustento, setSustento] = useState('');
  const [pruebas, setPruebas] = useState<string[]>(['']);
  const [masc, setMasc] = useState('');
  const [firma, setFirma] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  // --- 1. CARGAR DATOS AL INICIAR ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [resUbic, resInst] = await Promise.all([
          fetch('http://localhost:3000/casos/catalogos/ubicaciones'),
          fetch('http://localhost:3000/casos/catalogos/instituciones')
        ]);

        if (resUbic.ok && resInst.ok) {
          setUbicacionesData(await resUbic.json());
          setInstitucionesData(await resInst.json());
        } else {
          console.error("Error cargando catálogos");
          alert("⚠️ Error de conexión con la base de datos.");
        }
      } catch (e) {
        console.error(e);
        alert("⚠️ Error de red al cargar datos.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // --- FILTROS UBICACIÓN (CASCADA) ---
  const distritosDisponibles = useMemo(() => {
    if (!personal.id_provincia) return [];
    const prov = ubicacionesData.find(p => String(p.id_provincia) === String(personal.id_provincia));
    return prov ? prov.distrito : []; // 'distrito' en singular (Prisma)
  }, [personal.id_provincia, ubicacionesData]);

  const corregimientosDisponibles = useMemo(() => {
    if (!personal.id_distrito) return [];
    const dist = distritosDisponibles.find((d:any) => String(d.id_distrito) === String(personal.id_distrito));
    return dist ? dist.corregimiento : []; // 'corregimiento' en singular
  }, [personal.id_distrito, distritosDisponibles]);

  // --- HANDLERS ---
  const handleAccionChange = (accion: string) => {
    setAcciones(prev => prev.includes(accion) ? prev.filter(a => a !== accion) : [...prev, accion]);
  };

  const handlePruebaChange = (index: number, valor: string) => {
    const nuevas = [...pruebas];
    nuevas[index] = valor;
    setPruebas(nuevas);
  };

  const handleProvinciaChange = (e: any) => {
    setPersonal(prev => ({ ...prev, id_provincia: e.target.value, id_distrito: '', id_corregimiento: '' }));
  };

  const handleDistritoChange = (e: any) => {
    setPersonal(prev => ({ ...prev, id_distrito: e.target.value, id_corregimiento: '' }));
  };

  // --- ENVÍO ---
  const enviarFormulario = async () => {
    if (!personal.nombre || !personal.cedula) return alert("Faltan datos personales");
    if (!personal.id_corregimiento) return alert("Seleccione su ubicación completa.");
    if (!personal.direccion_especifica) return alert("Escriba su dirección específica.");
    if (!emisor.entidad) return alert("Indique la entidad emisora del acto");
    if (!firma) return alert("Falta la firma");

    setEnviando(true);

    const payload = {
      personal, tieneAbogado, abogado, 
      emisor, laboral, acciones, sustento, 
      pruebas: pruebas.filter(p => p.trim() !== ''), 
      masc, firma
    };

    try {
      const res = await fetch('http://localhost:3000/casos/recurso-apelacion', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        alert(`✅ RECURSO ENVIADO. Expediente: ${data.expediente}`);
        onVolver();
      } else {
        const err = await res.json();
        alert("❌ Error: " + (err.message || "Error desconocido"));
      }
    } catch (e) {
      alert("⚠️ Error de conexión");
    } finally {
      setEnviando(false);
    }
  };

  if (loading) return <div className="p-10 text-center font-bold text-gray-500">Cargando formulario...</div>;

  return (
    <div className="bg-white max-w-5xl mx-auto shadow-2xl rounded-xl border border-slate-300 overflow-hidden mt-8 mb-10 font-sans animate-fade-in-up">
      <div className="bg-orange-600 text-white p-6 text-center border-b-4 border-orange-800">
        <h1 className="text-2xl font-bold uppercase tracking-wide">Recurso de Apelación</h1>
        <p className="text-orange-100 text-sm mt-1">Sala Unitaria / Tribunal Administrativo</p>
      </div>

      <div className="p-8 space-y-8">
        
        {/* 1. DATOS PERSONALES */}
        <section>
          <h3 className="text-lg font-bold text-orange-900 border-b pb-2 mb-4">1. Datos del Recurrente</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input placeholder="Nombre" className="input-box" onChange={e => setPersonal({...personal, nombre: e.target.value})} />
            <input placeholder="Apellido" className="input-box" onChange={e => setPersonal({...personal, apellido: e.target.value})} />
            <input placeholder="Cédula" className="input-box" onChange={e => setPersonal({...personal, cedula: e.target.value})} />
            <input placeholder="Teléfono" className="input-box" onChange={e => setPersonal({...personal, telefono: e.target.value})} />
            <input placeholder="Correo" className="input-box col-span-2" onChange={e => setPersonal({...personal, correo: e.target.value})} />

            {/* UBICACIÓN */}
            <div className="col-span-2 bg-orange-50 p-4 rounded border grid md:grid-cols-3 gap-4 mt-2">
              <div className="md:col-span-1">
                <label className="label-sm">Provincia</label>
                <select className="input-box w-full" value={personal.id_provincia} onChange={handleProvinciaChange}>
                   <option value="">-- Seleccione --</option>
                   {ubicacionesData.map((p:any) => <option key={p.id_provincia} value={p.id_provincia}>{p.nombre_provincia}</option>)}
                </select>
              </div>
              <div className="md:col-span-1">
                <label className="label-sm">Distrito</label>
                <select className="input-box w-full" value={personal.id_distrito} disabled={!personal.id_provincia} onChange={handleDistritoChange}>
                   <option value="">-- Seleccione --</option>
                   {distritosDisponibles.map((d:any) => <option key={d.id_distrito} value={d.id_distrito}>{d.nombre_distrito}</option>)}
                </select>
              </div>
              <div className="md:col-span-1">
                <label className="label-sm">Corregimiento</label>
                <select className="input-box w-full" value={personal.id_corregimiento} disabled={!personal.id_distrito} onChange={e => setPersonal({...personal, id_corregimiento: e.target.value})}>
                   <option value="">-- Seleccione --</option>
                   {corregimientosDisponibles.map((c:any) => <option key={c.id_corregimiento} value={c.id_corregimiento}>{c.nombre_corregimiento}</option>)}
                </select>
              </div>
              
              {/* CAMPO TEXTO PARA DIRECCIÓN/POBLADO */}
              <div className="col-span-3">
                <label className="label-sm">Dirección Específica / Poblado</label>
                <input 
                  className="input-box" 
                  placeholder="Ej: Barriada San José, Calle Principal, Casa 5" 
                  onChange={e => setPersonal({...personal, direccion_especifica: e.target.value})} 
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. DATOS DEL ACTO IMPUGNADO */}
        <section className="bg-slate-50 p-4 rounded border">
          <h3 className="text-lg font-bold text-slate-800 mb-4">2. Datos del Acto Administrativo Impugnado</h3>
          <div className="grid md:grid-cols-2 gap-4">
             <div>
                <label className="label-sm">Entidad Emisora</label>
                <select className="input-box w-full" onChange={e => setEmisor({...emisor, entidad: e.target.value})}>
                   <option value="">-- Seleccione Entidad --</option>
                   {Object.keys(institucionesData).map((sector) => (
                      <optgroup key={sector} label={sector}>
                        {institucionesData[sector].map((inst: any, idx: number) => (
                          <option key={idx} value={inst.nombre}>{inst.nombre}</option>
                        ))}
                      </optgroup>
                   ))}
                </select>
             </div>
             <div><label className="label-sm">Funcionario que firma</label><input className="input-box" onChange={e => setEmisor({...emisor, nombre: e.target.value})} /></div>
             <div><label className="label-sm">Cargo del Funcionario</label><input className="input-box" onChange={e => setEmisor({...emisor, cargo: e.target.value})} /></div>
          </div>
        </section>

        {/* 3. ACCIONES Y HECHOS */}
        <section>
          <h3 className="font-bold text-slate-800 mb-2">3. Acciones de Recursos Humanos Impugnadas</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4 bg-orange-50 p-4 rounded text-sm">
             {["Destitución", "Desvinculación", "Traslado", "Suspensión", "Vacaciones", "Evaluación de Desempeño"].map(a => (
                <label key={a} className="flex items-center gap-2 cursor-pointer"><input type="checkbox" onChange={() => handleAccionChange(a)} /> {a}</label>
             ))}
          </div>
          
          <label className="label-sm">Hechos y Fundamentos</label>
          <textarea className="w-full h-32 p-3 border rounded" placeholder="Describa los hechos..." onChange={e => setSustento(e.target.value)}></textarea>
        </section>

        {/* 4. PRUEBAS */}
        <section>
           <h3 className="font-bold text-slate-800 mb-2">4. Pruebas Aportadas</h3>
           {pruebas.map((p, i) => (
             <div key={i} className="flex gap-2 mb-2">
                <span className="font-bold text-slate-400">{i+1}.</span>
                <input className="input-box" value={p} onChange={e => handlePruebaChange(i, e.target.value)} placeholder="Descripción del documento..." />
             </div>
           ))}
           <button onClick={() => setPruebas([...pruebas, ''])} className="text-sm text-orange-600 font-bold hover:underline">+ Agregar otra prueba</button>
        </section>
        
        {/* 5. FIRMA */}
        <FirmaDigital onFirmaCapturada={setFirma} />

        {/* BOTONES */}
        <div className="pt-4 border-t flex justify-end gap-4 mt-6">
          <button onClick={onVolver} className="px-4 py-2 border rounded hover:bg-slate-100">Cancelar</button>
          <button onClick={enviarFormulario} disabled={enviando || !firma} className={`px-6 py-2 rounded text-white font-bold ${enviando || !firma ? 'bg-gray-400' : 'bg-orange-600 hover:bg-orange-700'}`}>
            {enviando ? 'Enviando...' : 'ENVIAR RECURSO'}
          </button>
        </div>
      </div>
      <style>{`.input-box { width: 100%; padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 0.375rem; display: block; box-sizing: border-box; } .label-sm { font-size: 0.75rem; font-weight: 700; color: #64748b; margin-bottom: 0.25rem; display: block; }`}</style>
    </div>
  );
}