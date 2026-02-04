// ==========================================
// PROYECTO: GESTO_TAFP
// Archivo: frontend/src/pages/Login.tsx
// ==========================================
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // <--- NUEVO: Importamos el navegador

export default function Login() {
  const navigate = useNavigate(); // <--- NUEVO: Activamos el GPS
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      const response = await fetch('http://localhost:3000/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // --- LÓGICA NUEVA DE REDIRECCIÓN ---
        // 1. Guardamos el token y el usuario
        localStorage.setItem('token', data.access_token);
        localStorage.setItem('user', JSON.stringify(data.user));

        // 2. Decidimos a dónde ir según el cargo
        if (data.user.id_cargo === 1 || data.user.id_cargo === '1') {
             // Si es ADMIN, iría al panel administrativo (a futuro)
             // Por ahora lo mandamos al dashboard también, o crea una ruta '/admin'
             console.log("Es Admin, redirigiendo...");
             navigate('/dashboard'); 
        } else {
             // Si es USUARIO (Secretario, etc), va a los formularios
             navigate('/dashboard');
        }
        // -----------------------------------

      } else {
        alert("❌ ERROR DE ACCESO\n\n" + (data.message || "Credenciales incorrectas"));
      }
    } catch (error) {
      console.error("Error:", error);
      alert("⚠️ NO HAY CONEXIÓN\n\nEl servidor no responde. Verifica que Docker esté corriendo.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgot = () => {
    alert("🔒 Contacte a Soporte IT:\n\n📧 soporte@tafp.gob.pa");
  };

  // Sub-componente de Iconos
  const SocialIcon = ({ path }: { path: string }) => (
    <a href="#" className="text-gray-400 hover:text-[#3F5770] transition-transform hover:-translate-y-1">
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d={path} /></svg>
    </a>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 relative overflow-hidden">
      
      {/* --- CAPA 0: FONDO DE OLAS --- */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden pointer-events-none">
        <svg viewBox="0 0 1440 320" className="absolute w-full min-w-[1000px] h-auto opacity-90" preserveAspectRatio="none">
          <path fill="#C7B283" fillOpacity="0.6" d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,197.3C1248,213,1344,203,1392,197.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" className="transform translate-y-12"></path>
          <path fill="#3F5770" fillOpacity="0.8" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      {/* --- CAPA 1: TARJETA DE LOGIN --- */}
      <div className="bg-white p-12 rounded-2xl shadow-2xl w-full max-w-md border-t-8 border-[#C7B283] flex flex-col items-center relative z-10">
        
        <div className="mb-8 flex flex-col items-center text-center">
            {/* Si tienes el logo, úsalo, si no, usa el texto fallback */}
            <h1 className="text-4xl font-serif text-[#3F5770] font-bold border-b-4 border-[#C7B283] mb-2">TAFP</h1>
            <h2 className="text-2xl font-bold text-gray-800">Bienvenido</h2>
            <p className="text-gray-500 text-sm">Sistema de Gestión de Expedientes</p>
        </div>

        <form onSubmit={handleLogin} className="w-full space-y-5">
          <input
            type="email"
            placeholder="Correo Institucional"
            className="w-full px-5 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:border-[#C7B283] focus:ring-2 focus:ring-[#C7B283]/30 outline-none transition-all"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Contraseña"
            className="w-full px-5 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:border-[#C7B283] focus:ring-2 focus:ring-[#C7B283]/30 outline-none transition-all"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full bg-[#3F5770] text-white font-bold uppercase tracking-widest py-3 rounded-lg hover:bg-[#2c3e50] transition-all shadow-lg hover:shadow-xl transform active:scale-95 ${isLoading ? 'opacity-70' : ''}`}
          >
            {isLoading ? "Conectando..." : "Ingresar"}
          </button>
        </form>

        <div className="mt-6 text-center">
          <button onClick={handleForgot} className="text-sm text-gray-400 hover:text-[#C7B283] transition-colors">
            ¿Olvidó su contraseña?
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-100 w-full flex justify-center space-x-6 opacity-70">
           <SocialIcon path="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
           <SocialIcon path="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </div>
      </div>
    </div>
  );
}