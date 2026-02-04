import { useRef, useState } from 'react';
import SignatureCanvas from 'react-signature-canvas';

interface Props {
  onFirmaCapturada: (imagenBase64: string | null) => void;
}

export default function FirmaDigital({ onFirmaCapturada }: Props) {
  const sigCanvas = useRef<any>({});
  const [firmado, setFirmado] = useState(false);
  const [aceptarTerminos, setAceptarTerminos] = useState(false);

  const limpiar = () => {
    sigCanvas.current.clear();
    setFirmado(false);
    onFirmaCapturada(null);
  };

  const guardarFirma = () => {
    if (sigCanvas.current.isEmpty()) {
      return alert("⚠️ El recuadro de firma está vacío. Por favor dibuje su firma.");
    }
    
    // CORRECCIÓN APLICADA AQUÍ 👇
    // Usamos getCanvas() en lugar de getTrimmedCanvas() para evitar el error de Vite
    const imagenURL = sigCanvas.current.getCanvas().toDataURL('image/png');
    
    setFirmado(true);
    onFirmaCapturada(imagenURL);
    
    alert("✅ ¡Firma guardada correctamente!\n\nAhora el botón 'ENVIAR SOLICITUD' estará habilitado.");
  };

  return (
    <div className="border border-slate-300 rounded-lg p-6 bg-slate-50 mt-4 shadow-sm animate-fade-in">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-lg font-bold text-slate-700">
          Firma del Solicitante <span className="text-red-500">*</span>
        </h3>
        {firmado && <span className="text-green-600 font-bold text-sm bg-green-100 px-2 py-1 rounded border border-green-200">✅ Firma Lista</span>}
      </div>
      
      <div className={`flex items-start gap-3 mb-4 p-3 border rounded text-sm transition-colors ${aceptarTerminos ? 'bg-blue-50 border-blue-200 text-blue-900' : 'bg-yellow-50 border-yellow-200 text-yellow-800'}`}>
        <input 
          type="checkbox" 
          id="terminos" 
          className="mt-1 w-5 h-5 cursor-pointer accent-blue-600"
          checked={aceptarTerminos}
          onChange={(e) => setAceptarTerminos(e.target.checked)}
        />
        <label htmlFor="terminos" className="cursor-pointer font-medium select-none">
          Declaro bajo la gravedad de juramento que la información es verdadera (Artículo 385 del Código Penal).
        </label>
      </div>

      <div className={`border-2 border-dashed rounded-lg relative mb-4 h-48 bg-white transition-all ${firmado ? 'border-green-500 opacity-60 pointer-events-none' : 'border-slate-400 hover:border-blue-400'}`}>
        <SignatureCanvas 
          ref={sigCanvas}
          penColor="black"
          velocityFilterWeight={0.7}
          canvasProps={{ className: 'w-full h-full cursor-crosshair rounded-lg' }}
          onBegin={() => setFirmado(false)}
        />
        {!aceptarTerminos && (
          <div className="absolute inset-0 bg-slate-100 bg-opacity-90 flex flex-col items-center justify-center text-slate-500 z-10 rounded-lg cursor-not-allowed">
            <span className="text-2xl mb-1">🔒</span>
            <p className="font-bold text-sm">Primero acepte los términos arriba</p>
          </div>
        )}
        {aceptarTerminos && !firmado && (
          <span className="absolute bottom-2 right-2 text-xs text-slate-300 pointer-events-none">Dibuje aquí</span>
        )}
      </div>

      <div className="flex gap-4">
        <button 
          type="button" 
          onClick={limpiar} 
          disabled={!aceptarTerminos} 
          className="px-4 py-2 text-red-600 border border-red-200 rounded hover:bg-red-50 text-sm font-bold disabled:opacity-50 transition"
        >
          Borrar / Corregir
        </button>
        
        <button 
          type="button" 
          onClick={guardarFirma} 
          disabled={!aceptarTerminos} 
          className={`px-6 py-2 rounded text-white font-bold text-sm ml-auto shadow-sm transition-transform active:scale-95 ${aceptarTerminos ? (firmado ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700') : 'bg-gray-400 cursor-not-allowed'}`}
        >
          {firmado ? '✅ Firma Guardada' : '💾 Guardar Firma'}
        </button>
      </div>
    </div>
  );
}