// ==========================================
// Archivo: src/components/FormularioExpediente.tsx
// ==========================================
import { useState } from 'react';
// CORRECCIÓN AQUÍ: Separamos los tipos con 'import type'
import type { ChangeEvent, FormEvent } from 'react';

interface Campo {
  id: string;
  label: string;
  type: 'text' | 'date' | 'textarea' | 'select';
  options?: string[];
}

interface FormularioProps {
  titulo: string;
  descripcion: string;
  ejemplo: string;
  campos: Campo[];
  onVolver: () => void;
}

export default function FormularioExpediente({ titulo, descripcion, ejemplo, campos, onVolver }: FormularioProps) {
  const [mostrarAyuda, setMostrarAyuda] = useState(false);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [archivo, setArchivo] = useState<File | null>(null);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setArchivo(e.target.files[0]);
    }
  };

  const isFormValid = () => {
    const camposLlenos = campos.every(campo => {
      const valor = formData[campo.id];
      return valor && valor.trim() !== '';
    });
    return camposLlenos && archivo !== null;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!isFormValid()) return;
    alert("¡Expediente listo para enviar! (Simulación)");
  };

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg max-w-4xl mx-auto mt-4">
      <div className="flex justify-between items-center mb-6 border-b pb-4">
        <h2 className="text-2xl font-bold text-slate-800">{titulo}</h2>
        <div className="flex gap-2">
          <button onClick={() => setMostrarAyuda(!mostrarAyuda)} className="text-blue-600 text-sm font-semibold hover:underline">
            {mostrarAyuda ? 'Ocultar Ayuda' : 'Ayuda 🤔'}
          </button>
          <button onClick={onVolver} className="text-gray-500 hover:text-gray-700 underline text-sm">
            Cancelar
          </button>
        </div>
      </div>

      {mostrarAyuda && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded">
          <p className="text-blue-700 text-sm"><b>Definición:</b> {descripcion}</p>
          <p className="text-blue-600 text-sm italic mt-1"><b>Ejemplo:</b> "{ejemplo}"</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {campos.map((campo) => (
            <div key={campo.id} className="flex flex-col">
              <label className="text-sm font-medium text-gray-700 mb-1">
                {campo.label} <span className="text-red-500">*</span>
              </label>
              {campo.type === 'textarea' ? (
                <textarea name={campo.id} rows={3} className="border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none" onChange={handleChange} />
              ) : campo.type === 'select' ? (
                <select name={campo.id} className="border border-gray-300 rounded p-2 bg-white" onChange={handleChange} defaultValue="">
                  <option value="" disabled>-- Seleccione --</option>
                  {campo.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                </select>
              ) : (
                <input type={campo.type} name={campo.id} className="border border-gray-300 rounded p-2 focus:ring-2 focus:ring-blue-500 outline-none" onChange={handleChange} />
              )}
            </div>
          ))}
        </div>

        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:bg-gray-50 transition">
          <p className="font-medium text-gray-700 mb-2">Adjuntar Documento (PDF/IMG) <span className="text-red-500">*</span></p>
          <input type="file" accept=".pdf, image/*" onChange={handleFileChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
        </div>

        <button type="submit" disabled={!isFormValid()} className={`w-full py-3 rounded-lg font-bold text-white transition-all ${isFormValid() ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}>
          {isFormValid() ? '📤 Enviar Expediente' : '⚠️ Complete todos los campos'}
        </button>
      </form>
    </div>
  );
}