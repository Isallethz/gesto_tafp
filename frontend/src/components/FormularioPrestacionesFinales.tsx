import { useState, useEffect, useMemo } from 'react';
import FirmaDigital from './FirmaDigital';

// =====================================================================
// 1. OPCIONES ESTÁTICAS
// =====================================================================
const TIPOS_CARRERA = [
  "Carrera Administrativa", "Carrera Docente", "Carrera Diplomática y Consular",
  "Carrera Ciencias de la Salud", "Carrera Policial", "Carrera Ciencias Agropecuarias",
];

const PRESTACIONES_OPCIONES = [
  { id: 1, label: "Salarios por horas y días adeudados" },
  { id: 2, label: "Vacaciones" },
  { id: 3, label: "Prima de Antigüedad" },
  { id: 4, label: "Décimo Tercer Mes" },
  { id: 5, label: "Bonificaciones (Servidor Público)" },
  { id: 6, label: "Otra" },
];

export default function FormularioPrestacionesFinales({ onVolver }: { onVolver: () => void }) {
  // --- ESTADOS DE DATOS ---
  const [ubicacionesData, setUbicacionesData] = useState<any[]>([]); 
  const [institucionesData, setInstitucionesData] = useState<any>({}); 
  const [loading, setLoading] = useState(true);

  // --- ESTADOS DEL FORMULARIO ---
  const [personal, setPersonal] = useState({ 
    nombre: '', apellido: '', cedula: '', telefono: '', correo: '',
    // Geografía
    id_provincia: '', id_distrito: '', id_corregimiento: '',
    // ESTE ES EL POBLADO (TEXTO LIBRE)
    direccion_especifica: '' 
  });
  
  const [tieneAbogado, setTieneAbogado] = useState(false);
  const [abogado, setAbogado] = useState({ nombre: '', idoneidad: '', cedula: '', telefono: '', correo: '' });
  const [entidad, setEntidad] = useState({ nombre_entidad: '', cargo: '', fechaInicio: '', fechaFin: '', tiempoLaborado: '', ultimoSalario: '' });
  const [historial, setHistorial] = useState(Array(5).fill({ entidad: '', cargo: '', periodo: '' }));
  const [carrera, setCarrera] = useState({ pertenece: '', tipo: '', otra: '' });
  const [sustento, setSustento] = useState('');
  const [prestaciones, setPrestaciones] = useState<any>({});
  const [masc, setMasc] = useState('');
  
  const [firma, setFirma] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [errorFechas, setErrorFechas] = useState('');

  // --- 1. CARGAR DATOS ---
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
          alert("⚠️ No se pudieron cargar los datos del servidor.");
        }
      } catch (error) {
        console.error("Error de conexión:", error);
        alert("⚠️ Error de conexión con el API.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  // --- LÓGICA GEOGRÁFICA (CASCADA) ---
  const distritosDisponibles = useMemo(() => {
    if (!personal.id_provincia) return [];
    const prov = ubicacionesData.find(p => String(p.id_provincia) === String(personal.id_provincia));
    return prov ? prov.distrito : []; 
  }, [personal.id_provincia, ubicacionesData]);

  const corregimientosDisponibles = useMemo(() => {
    if (!personal.id_distrito) return [];
    const dist = distritosDisponibles.find((d: any) => String(d.id_distrito) === String(personal.id_distrito));
    return dist ? dist.corregimiento : [];
  }, [personal.id_distrito, distritosDisponibles]);

  // --- HANDLERS UBICACION ---
  const handleProvinciaChange = (e: any) => {
    setPersonal(prev => ({ ...prev, id_provincia: e.target.value, id_distrito: '', id_corregimiento: '' }));
  };
  const handleDistritoChange = (e: any) => {
    setPersonal(prev => ({ ...prev, id_distrito: e.target.value, id_corregimiento: '' }));
  };

  // --- CÁLCULO TIEMPO ---
  useEffect(() => {
    if (entidad.fechaInicio && entidad.fechaFin) {
      const d1 = new Date(entidad.fechaInicio);
      const d2 = new Date(entidad.fechaFin);
      if (d2 < d1) {
        setErrorFechas('⚠️ Error fechas');
        setEntidad(prev => ({ ...prev, tiempoLaborado: '' }));
      } else {
        setErrorFechas('');
        let meses = (d2.getFullYear() - d1.getFullYear()) * 12 + (d2.getMonth() - d1.getMonth());
        if (d2.getDate() < d1.getDate()) meses--;
        setEntidad(prev => ({ ...prev, tiempoLaborado: `${Math.floor(meses / 12)} años y ${meses % 12} meses` }));
      }
    }
  }, [entidad.fechaInicio, entidad.fechaFin]);

  // --- OTROS HANDLERS ---
  const handleHistorial = (index: number, campo: string, valor: string) => {
    const copia = [...historial];
    copia[index] = { ...copia[index], [campo]: valor };
    setHistorial(copia);
  };
  const handlePrestacionCheck = (id: number) => {
    setPrestaciones((prev: any) => ({ ...prev, [id]: prev[id] ? undefined : { checked: true, monto: '', tiempo: '' } }));
  };
  const handlePrestacionInput = (id: number, campo: string, valor: string) => {
    setPrestaciones((prev: any) => ({ ...prev, [id]: { ...prev[id], [campo]: valor } }));
  };

  // --- ENVÍO ---
  const enviarFormulario = async () => {
    // Validaciones
    if (!personal.nombre || !personal.cedula || !personal.correo) return alert("Faltan datos personales.");
    if (!entidad.nombre_entidad) return alert("Seleccione la Entidad.");
    
    // VALIDAMOS QUE HAYA ELEGIDO CORREGIMIENTO Y ESCRITO EL POBLADO
    if (!personal.id_corregimiento) return alert("Seleccione Provincia, Distrito y Corregimiento.");
    if (!personal.direccion_especifica || personal.direccion_especifica.trim() === "") return alert("⚠️ Debe escribir el Poblado (Barrio, Calle, Casa).");
    
    if (!firma) return alert("Falta la firma.");

    setEnviando(true);
    
    const prestacionesArray = Object.keys(prestaciones).filter(k => prestaciones[k]).map(key => ({
      id: key, monto: prestaciones[key].monto, tiempo: prestaciones[key].tiempo
    }));

    const payload = {
      personal, tieneAbogado, abogado, entidad, historial, carrera, sustento,
      prestacionesSeleccionadas: prestacionesArray, masc, firma
    };

    console.log("Enviando:", payload);

    try {
      const res = await fetch('http://localhost:3000/casos/prestaciones-finales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        const data = await res.json();
        alert(`✅ EXPEDIENTE CREADO: ${data.expediente}`);
        onVolver();
      } else {
        const err = await res.json();
        alert("❌ Error al guardar: " + (err.message || "Error desconocido"));
      }
    } catch (e) {
      alert("⚠️ Error de conexión.");
    } finally {
      setEnviando(false);
    }
  };

  if (loading) return <div className="p-10 text-center font-bold text-gray-500">Cargando datos...</div>;

  return (
    <div className="bg-white max-w-5xl mx-auto shadow-xl rounded-xl border border-slate-300 overflow-hidden mt-8 mb-10 font-sans animate-fade-in-up">
      <div className="bg-slate-900 text-white p-6 text-center border-b-4 border-yellow-500">
        <h1 className="text-2xl font-bold uppercase tracking-wide">Solicitud de Prestaciones Finales</h1>
        <p className="text-slate-400 text-sm mt-1">Formulario Oficial Digital</p>
      </div>

      <div className="p-8 space-y-8">
        
        {/* 1. DATOS PERSONALES */}
        <section>
          <h3 className="text-lg font-bold text-blue-900 border-b pb-2 mb-4">1. Datos Personales y Domicilio</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <input placeholder="Nombre" className="input-box" value={personal.nombre} onChange={e => setPersonal({...personal, nombre: e.target.value})} />
            <input placeholder="Apellido" className="input-box" value={personal.apellido} onChange={e => setPersonal({...personal, apellido: e.target.value})} />
            
            {/* SOLO NÚMEROS Y GUIONES */}
            <input 
              placeholder="Cédula (con guiones)" className="input-box" value={personal.cedula}
              onChange={e => setPersonal({...personal, cedula: e.target.value.replace(/[^0-9-]/g, '')})} 
            />
            <input 
              placeholder="Teléfono" className="input-box" value={personal.telefono}
              onChange={e => setPersonal({...personal, telefono: e.target.value.replace(/[^0-9-]/g, '')})} 
            />
            
            <input placeholder="Correo Electrónico" className="input-box col-span-2" value={personal.correo} onChange={e => setPersonal({...personal, correo: e.target.value})} />
            
            {/* UBICACIÓN SIN ACORDEÓN DE POBLADO */}
            <div className="col-span-2 bg-slate-50 p-4 rounded border grid md:grid-cols-3 gap-4 mt-2">
              <div className="md:col-span-1">
                <label className="label-sm">Provincia</label>
                <select className="input-box w-full" value={personal.id_provincia} onChange={handleProvinciaChange}>
                  <option value="">-- Seleccione --</option>
                  {ubicacionesData.map((p: any) => <option key={p.id_provincia} value={p.id_provincia}>{p.nombre_provincia}</option>)}
                </select>
              </div>
              <div className="md:col-span-1">
                <label className="label-sm">Distrito</label>
                <select className="input-box w-full" value={personal.id_distrito} disabled={!personal.id_provincia} onChange={handleDistritoChange}>
                  <option value="">-- Seleccione --</option>
                  {distritosDisponibles.map((d: any) => <option key={d.id_distrito} value={d.id_distrito}>{d.nombre_distrito}</option>)}
                </select>
              </div>
              <div className="md:col-span-1">
                <label className="label-sm">Corregimiento</label>
                <select className="input-box w-full" value={personal.id_corregimiento} disabled={!personal.id_distrito} onChange={e => setPersonal({...personal, id_corregimiento: e.target.value})}>
                  <option value="">-- Seleccione --</option>
                  {corregimientosDisponibles.map((c: any) => <option key={c.id_corregimiento} value={c.id_corregimiento}>{c.nombre_corregimiento}</option>)}
                </select>
              </div>
              
              {/* ¡AQUÍ ESTÁ! SOLO EL CAMPO DE TEXTO PARA POBLADO */}
              <div className="col-span-3">
                <label className="label-sm font-bold text-blue-800">POBLADO (Barrio, Calle, Casa, Referencia)</label>
                <input 
                  className="input-box bg-white border-blue-200 focus:border-blue-500" 
                  placeholder="Escriba aquí su poblado exacto. Ej: Barriada Los Ángeles, Calle 5ta, Casa 40" 
                  value={personal.direccion_especifica}
                  onChange={e => setPersonal({...personal, direccion_especifica: e.target.value})} 
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOGADO */}
        <section className="bg-slate-50 p-4 rounded border">
          <label className="flex gap-2 font-bold mb-3">
             <input type="checkbox" onChange={e => setTieneAbogado(e.target.checked)} /> ¿Tiene Abogado?
          </label>
          {tieneAbogado && (
            <div className="grid md:grid-cols-2 gap-4">
              <input placeholder="Nombre" className="input-box" onChange={e => setAbogado({...abogado, nombre: e.target.value})} />
              <input placeholder="Idoneidad" className="input-box" onChange={e => setAbogado({...abogado, idoneidad: e.target.value})} />
              <input 
                placeholder="Cédula" className="input-box" value={abogado.cedula}
                onChange={e => setAbogado({...abogado, cedula: e.target.value.replace(/[^0-9-]/g, '')})} 
              />
              <input 
                placeholder="Teléfono" className="input-box" value={abogado.telefono}
                onChange={e => setAbogado({...abogado, telefono: e.target.value.replace(/[^0-9-]/g, '')})} 
              />
              <input placeholder="Correo" className="input-box col-span-2" onChange={e => setAbogado({...abogado, correo: e.target.value})} />
            </div>
          )}
        </section>

        {/* 3. ENTIDAD */}
        <section>
          <h3 className="text-lg font-bold text-blue-900 border-b pb-2 mb-4">3. Entidad Laborada</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="col-span-2 md:col-span-1">
              <label className="label-sm">Institución</label>
              <select className="input-box w-full" onChange={e => setEntidad({...entidad, nombre_entidad: e.target.value})}>
                <option value="">-- Seleccione Entidad --</option>
                {Object.keys(institucionesData).map((sector) => (
                  <optgroup key={sector} label={sector}>
                    {institucionesData[sector].map((inst: any, idx: number) => (
                      <option key={idx} value={inst.nombre}>{inst.nombre} {inst.sigla ? `(${inst.sigla})` : ''}</option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </div>
            
            <div className="col-span-2 md:col-span-1"><label className="label-sm">Cargo</label><input className="input-box" onChange={e => setEntidad({...entidad, cargo: e.target.value})} /></div>
            <div><label className="label-sm">Inicio</label><input type="date" className="input-box" onChange={e => setEntidad({...entidad, fechaInicio: e.target.value})} /></div>
            <div><label className="label-sm">Fin</label><input type="date" className="input-box" onChange={e => setEntidad({...entidad, fechaFin: e.target.value})} /></div>
            <div><label className="label-sm">Tiempo</label><input readOnly className="input-box bg-slate-100" value={entidad.tiempoLaborado} /></div>
            
            {/* SALARIO: SOLO NÚMEROS */}
            <div>
              <label className="label-sm">Último Salario</label>
              <input 
                type="number" className="input-box" min="0" step="0.01"
                onChange={e => setEntidad({...entidad, ultimoSalario: e.target.value})} 
              />
            </div>
          </div>

          <h4 className="font-bold text-slate-700 mt-4 mb-2">3.1 Historial Laboral</h4>
          <div className="overflow-x-auto border rounded-lg">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100 uppercase text-xs font-bold text-slate-600">
                <tr><th className="p-3">Entidad</th><th className="p-3">Cargo</th><th className="p-3">Periodo</th></tr>
              </thead>
              <tbody>
                {historial.map((fila, i) => (
                  <tr key={i} className="border-t border-slate-100 hover:bg-slate-50">
                    <td className="p-2"><input className="w-full p-1 border rounded" value={fila.entidad} onChange={e => handleHistorial(i, 'entidad', e.target.value)} /></td>
                    <td className="p-2"><input className="w-full p-1 border rounded" value={fila.cargo} onChange={e => handleHistorial(i, 'cargo', e.target.value)} /></td>
                    <td className="p-2"><input className="w-full p-1 border rounded" value={fila.periodo} onChange={e => handleHistorial(i, 'periodo', e.target.value)} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 4. CARRERA */}
        <section className="bg-slate-50 p-4 rounded border">
          <h3 className="font-bold text-blue-900 mb-2">4. Carrera Pública</h3>
          <div className="flex gap-4 mb-2">
            <label><input type="radio" name="carrera" value="SI" onChange={e => setCarrera({...carrera, pertenece: 'SI'})} /> SÍ</label>
            <label><input type="radio" name="carrera" value="NO" onChange={e => setCarrera({...carrera, pertenece: 'NO'})} /> NO</label>
          </div>
          {carrera.pertenece === 'SI' && (
            <div className="grid grid-cols-2 gap-2 pl-4 border-l-4 border-blue-400">
              {TIPOS_CARRERA.map(t => <label key={t}><input type="radio" name="tipo" value={t} onChange={e => setCarrera({...carrera, tipo: t})} /> {t}</label>)}
            </div>
          )}
        </section>

        {/* 5. SUSTENTO */}
        <section>
          <h3 className="font-bold text-blue-900 mb-2">5. Sustento</h3>
          <textarea className="w-full h-32 p-3 border rounded" placeholder="Detalle los hechos..." onChange={e => setSustento(e.target.value)}></textarea>
        </section>

        {/* 6. PRESTACIONES */}
        <section className="bg-green-50 p-4 rounded border">
          <h3 className="font-bold text-green-900 mb-2">6. Prestaciones</h3>
          <div className="space-y-2">
            {PRESTACIONES_OPCIONES.map(op => (
              <div key={op.id} className="flex flex-col md:flex-row gap-2">
                <label className="w-64 font-bold">
                   <input type="checkbox" onChange={() => handlePrestacionCheck(op.id)} checked={!!prestaciones[op.id]} /> {op.label}
                </label>
                {prestaciones[op.id] && (
                  <div className="flex gap-2">
                    {/* MONTO: SOLO NÚMEROS */}
                    <input 
                      placeholder="Monto" type="number" min="0" step="0.01" className="border p-1 rounded w-24" 
                      onChange={e => handlePrestacionInput(op.id, 'monto', e.target.value)} 
                    />
                    <input placeholder="Tiempo" className="border p-1 rounded" onChange={e => handlePrestacionInput(op.id, 'tiempo', e.target.value)} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 7. MASC Y FIRMA */}
        <section className="space-y-4">
          <div className="bg-yellow-50 p-4 rounded border">
            <h4 className="font-bold text-yellow-900">MASC (Métodos Alternos)</h4>
            <div className="flex gap-4">
              <label><input type="radio" name="masc" value="SI" onChange={e => setMasc(e.target.value)} /> SÍ</label>
              <label><input type="radio" name="masc" value="NO" onChange={e => setMasc(e.target.value)} /> NO</label>
            </div>
          </div>
          <FirmaDigital onFirmaCapturada={setFirma} />
        </section>

        {/* BOTONES */}
        <div className="pt-4 border-t flex justify-end gap-4 mt-6">
          <button onClick={onVolver} className="px-4 py-2 border rounded hover:bg-slate-100">Cancelar</button>
          <button onClick={enviarFormulario} disabled={enviando || !firma} className={`px-8 py-3 rounded-lg text-white font-bold shadow-lg transition ${enviando || !firma ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'}`}>
            {enviando ? 'Enviando...' : 'ENVIAR SOLICITUD'}
          </button>
        </div>
      </div>
      <style>{`.input-box { width: 100%; padding: 0.5rem; border: 1px solid #cbd5e1; border-radius: 0.375rem; display: block; box-sizing: border-box; } .label-sm { font-size: 0.75rem; font-weight: 700; color: #64748b; margin-bottom: 0.25rem; display: block; }`}</style>
    </div>
  );
}