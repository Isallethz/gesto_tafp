// ==========================================
// PROYECTO: GESTO_TAFP
// Archivo: frontend/src/main.tsx
// Descripción: Bootstrapper de la Aplicación Cliente.
// Inicializa el motor de renderizado de React y monta el árbol de componentes
// en el nodo raíz del documento HTML.
// ==========================================

// 1. IMPORTACIONES DEL NÚCLEO DE REACT
// 'StrictMode': Componente envoltorio que activa comprobaciones y advertencias adicionales
// durante el desarrollo (ej: detección de efectos secundarios impuros).
import { StrictMode } from 'react'

// 'createRoot': API moderna de React 18 (Concurrent Mode).
// Reemplaza al antiguo 'ReactDOM.render', permitiendo funcionalidades de renderizado concurrente.
import { createRoot } from 'react-dom/client'

// 2. IMPORTACIÓN DE ESTILOS GLOBALES
// Inyecta los estilos base (Tailwind directives) en el bundle final.
import './index.css'

// 3. IMPORTACIÓN DEL COMPONENTE RAÍZ
// Importamos 'App', que contiene toda la lógica de vistas y enrutamiento.
import App from './App.tsx'

// 4. INICIALIZACIÓN Y RENDERIZADO
// A. Selección del Nodo DOM: Busca el elemento <div id="root"> en el index.html.
// B. Non-Null Assertion (!): El signo de exclamación asegura a TypeScript que este elemento
// DEFINITIVAMENTE existe, evitando errores de tipado 'null'.
createRoot(document.getElementById('root')!).render(
  
  // C. ENVOLTORIO DE DESARROLLO
  // StrictMode provoca que los componentes se rendericen dos veces en desarrollo
  // para exponer errores lógicos. No afecta en producción.
  <StrictMode>
    {/* D. MONTAJE DEL ÁRBOL DE COMPONENTES */}
    <App />
  </StrictMode>,
)