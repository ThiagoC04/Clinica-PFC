"use client";

import { useState } from "react";

export default function Home() {
  // --- ESTADO PARA ALTERNAR ENTRE LISTADO Y MAPA ---
  const [vistaActiva, setVistaActiva] = useState("listado"); // puede ser "listado" o "mapa"

  // --- DATOS Y ESTADO DEL CARRUSEL DE PROFESIONALES ---
const profesionales = [
    {
      nombre: "[Profesional 1]",
      especialidad: "Psicología Clínica",
      foto: "/profesionales/perfil_estandar.jpg",
      cobertura: "Particular y Obras Sociales",
      descripcion: "Especialista en abordaje integral de adicciones y acompañamiento terapéutico individual y familiar. [Completar matrícula y formación]."
    },
    {
      nombre: "[Profesional 2]",
      especialidad: "Psiquiatría",
      foto: "/profesionales/perfil_estandar.jpg",
      cobertura: "Particular y Obras Sociales",
      descripcion: "Evaluación diagnóstica, seguimiento farmacológico y abordaje interdisciplinario en salud mental. [Completar matrícula y formación]."
    },
    {
      nombre: "[Profesional 3]",
      especialidad: "Trabajo Social",
      foto: "/profesionales/perfil_estandar.jpg",
      cobertura: "Particular y Obras Sociales",
      descripcion: "Entrevistas de admisión, evaluación del entorno sociofamiliar y articulación de redes de contención. [Completar matrícula y formación]."
    }
  ];
  
  const [indiceProf, setIndiceProf] = useState(0);
  const avanzarProf = () => setIndiceProf((prev) => (prev + 1) % profesionales.length);
  const retrocederProf = () => setIndiceProf((prev) => (prev - 1 + profesionales.length) % profesionales.length);


  // --- DATOS Y ESTADO DEL CARRUSEL DE HISTORIAS ---
  const historias = [
    { id: 1, texto: "Excelente atención. El trato humano y la rapidez del diagnóstico fueron clave para mi recuperación temprana.", paciente: "Paciente A", patologia: "Tratamiento Integral" },
    { id: 2, texto: "La clínica cuenta con tecnología de punta. Me sentí muy contenido por todo el equipo de enfermería en todo momento.", paciente: "Paciente B", patologia: "Control General" },
    { id: 3, texto: "Profesionales muy capacitados. Me explicaron cada paso de mi intervención quirúrgica con mucha paciencia y claridad.", paciente: "Paciente C", patologia: "Rehabilitación" }
  ];

  const [indiceHistoria, setIndiceHistoria] = useState(0);
  const avanzarHistoria = () => setIndiceHistoria((prev) => (prev + 1) % historias.length);
  const retrocederHistoria = () => setIndiceHistoria((prev) => (prev - 1 + historias.length) % historias.length);


  return (
    <div className="bg-gray-50 min-h-screen text-gray-800 font-sans pb-10 overflow-x-hidden">
      
      {/* Navbar Minimalista */}
      <nav className="bg-white shadow-sm sticky top-0 z-20 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <img src="/Logo1.PNG" alt="Logo" className="h-12 w-auto" />
          <div className="flex items-center space-x-4 text-gray-600">
            <span className="hidden md:inline font-medium">Mi Cuenta</span>
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">👤</div>
          </div>
        </div>
      </nav>

      {/* Cabecera de Búsqueda y Botones de Vista */}
      <div className="bg-white py-6 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
              Especialistas en [Especialidad Médica]
            </h1>
            <p className="text-gray-500 mt-2">Encuentra a tu profesional ideal y reserva online.</p>
          </div>
          
          {/* Botones para alternar entre Listado y Mapa */}
          <div className="mt-4 md:mt-0 flex space-x-2">
            <button 
              onClick={() => setVistaActiva("listado")}
              className={`px-6 py-2 rounded-lg font-medium transition ${vistaActiva === "listado" ? "bg-teal-50 text-teal-700 border border-teal-200 shadow-sm" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"}`}
            >
              Listado
            </button>
            <button 
              onClick={() => setVistaActiva("mapa")}
              className={`px-6 py-2 rounded-lg font-medium transition ${vistaActiva === "mapa" ? "bg-teal-50 text-teal-700 border border-teal-200 shadow-sm" : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-50"}`}
            >
              Mapa
            </button>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Sidebar de Filtros */}
        <aside className="hidden lg:block lg:col-span-1">
          <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm sticky top-24">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">Filtros</h2>
            <div className="mb-6">
              <h3 className="font-semibold text-gray-700 mb-3">Cobertura Médica</h3>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option>[Tipo de Cobertura / Particular]</option>
                <option>[Obra Social 1]</option>
                <option>[Obra Social 2]</option>
              </select>
            </div>
            <div className="mb-6">
              <h3 className="font-semibold text-gray-700 mb-3">Días de Atención</h3>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option>Cualquier día</option>
                <option>Lunes a Viernes</option>
                <option>Fines de semana</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Sección Dinámica: Muestra Profesionales O el Mapa */}
        <div className="lg:col-span-3">
          {vistaActiva === "listado" ? (
            
            /* --- VISTA: CARRUSEL DE PROFESIONALES --- */
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 md:p-8 flex items-center gap-2 md:gap-6 relative">
              {/* Flecha Izquierda */}
              <button onClick={retrocederProf} className="text-4xl text-gray-300 hover:text-teal-600 transition p-1 md:p-2 z-10">&lsaquo;</button>
              
              <div className="flex-1 flex flex-col md:flex-row gap-6 md:gap-10 items-center md:items-start">
               {/* Foto a la Izquierda */}
                  <img
                    src={profesionales[indiceProf].foto}
                    alt={profesionales[indiceProf].nombre}
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover flex-shrink-0 shadow-inner bg-gray-200"
                  />

                {/* Descripción a la Derecha */}
                <div className="flex-1 flex flex-col justify-center text-center md:text-left">
                  <h3 className="text-2xl md:text-3xl font-bold text-teal-700 mb-1">{profesionales[indiceProf].nombre}</h3>
                  <p className="text-gray-600 font-medium text-lg mb-3">{profesionales[indiceProf].especialidad}</p>
                  
                  <div>
                    <span className="text-sm text-teal-700 inline-block bg-teal-50 px-3 py-1 rounded-full font-semibold border border-teal-100">
                      Acepta {profesionales[indiceProf].cobertura}
                    </span>
                  </div>
                  
                  {/* Espacio fijo para que las tarjetas no salten de tamaño */}
                  <p className="mt-5 text-gray-700 leading-relaxed min-h-[90px]">
                    {profesionales[indiceProf].descripcion}
                  </p>
                  
                  <div className="mt-6 flex flex-col sm:flex-row gap-3">
                    <button className="flex-1 bg-white border border-teal-600 text-teal-600 font-bold py-3 rounded-lg hover:bg-teal-50 transition text-center">Ver perfil</button>
                    <button className="flex-1 bg-teal-600 text-white font-bold py-3 rounded-lg hover:bg-teal-700 transition shadow-sm text-center">Reservar Turno</button>
                  </div>
                </div>
              </div>

              {/* Flecha Derecha */}
              <button onClick={avanzarProf} className="text-4xl text-gray-300 hover:text-teal-600 transition p-1 md:p-2 z-10">&rsaquo;</button>
            </div>

          ) : (

            /* --- VISTA: MAPA Y UBICACIÓN --- */
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Ubicación de la Clínica</h2>
              <p className="text-gray-600 mb-6">Estamos ubicados en un punto céntrico y de fácil acceso. Selecciona el botón debajo para iniciar la navegación guiada en tu celular.</p>
              
              {/* Iframe genérico de Google Maps */}
              <div className="w-full h-80 bg-gray-200 rounded-xl overflow-hidden mb-6 border border-gray-200 shadow-inner">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108713.88289456247!2d-60.76667954936357!3d-31.621213961129996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95b5a9adc40888e1%3A0xdcf7760e4738bba0!2sSanta%20Fe%2C%20Provincia%20de%20Santa%20Fe!5e0!3m2!1ses-419!2sar!4v1700000000000!5m2!1ses-419!2sar" 
                  width="100%" 
                  height="100%" 
                  style={{border:0}} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade">
                </iframe>
              </div>

              {/* Botón de cómo llegar - Abre Google Maps en una pestaña nueva */}
              <a href="https://www.google.com/maps/dir/?api=1&destination=Santa+Fe,+Argentina" target="_blank" rel="noopener noreferrer" className="w-full md:w-auto self-start inline-flex items-center justify-center bg-teal-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-teal-700 transition shadow-md">
                📍 Cómo llegar desde mi ubicación
              </a>
            </div>
          )}
        </div>
      </main>

      {/* Carrusel de Historias de Pacientes */}
      <section className="bg-teal-900 text-white py-16 mt-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-10">Historias de Pacientes</h2>
          
          <div className="bg-teal-800 rounded-2xl p-8 md:p-12 relative shadow-xl border border-teal-700 min-h-[250px] flex flex-col justify-center">
            {/* Controles flotantes */}
            <button onClick={retrocederHistoria} className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 text-teal-300 hover:text-white text-5xl transition">&lsaquo;</button>
            <button onClick={avanzarHistoria} className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 text-teal-300 hover:text-white text-5xl transition">&rsaquo;</button>
            
            <div className="px-10 md:px-16 transition-opacity duration-300">
              <p className="text-xl md:text-2xl font-light italic leading-relaxed mb-6">
                "{historias[indiceHistoria].texto}"
              </p>
              <div className="h-px w-16 bg-teal-500 mx-auto mb-4"></div>
              <p className="font-bold text-lg">{historias[indiceHistoria].paciente}</p>
              <p className="text-teal-300 text-sm">{historias[indiceHistoria].patologia}</p>
            </div>
          </div>
          
          {/* Indicadores (Puntitos) */}
          <div className="flex justify-center space-x-2 mt-6">
            {historias.map((_, index) => (
              <div key={index} className={`w-2.5 h-2.5 rounded-full ${index === indiceHistoria ? 'bg-white' : 'bg-teal-700'}`}></div>
            ))}
          </div>
        </div>
      </section>

      {/* Bloque SEO / Informativo */}
      <section className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-4xl mx-auto px-4 text-center md:text-left">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Sobre la consulta de [Especialidad]</h2>
          <p className="text-gray-600 leading-relaxed">
            [Descripción técnica enfocada al SEO sobre la especialidad médica. Explica de qué se encarga este especialista, qué evalúa, coordina y trata de forma frecuente en los pacientes para posicionamiento en buscadores.]
          </p>
        </div>
      </section>

      {/* Footer Minimalista */}
      <footer className="bg-[#0F1522] text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center md:text-left flex flex-col md:flex-row justify-between items-center">
          <div>
            <img src="/LogoFooter.PNG" alt="Logo" className="h-12 w-auto" />
            <p className="text-gray-600 text-sm mt-2">© 2026 Todos los derechos reservados.</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition">Centro de ayuda</a>
            <a href="#" className="hover:text-white transition">Términos y condiciones</a>
            <a href="#" className="hover:text-white transition">Políticas de privacidad</a>
          </div>
        </div>
      </footer>

    </div>
  );
}