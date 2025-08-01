import Image from "next/image";
export default function About() {
  return (
    <section className="bg-black text-white py-20 px-6 fade">
      <div className="max-w-4xl mx-auto">
        <Image src="/jordan.webp" alt="Foto de Jordan" width={160} height={160} className="rounded-full mx-auto" priority />
        <h2 className="text-3xl md:text-4xl font-bold mb-8">👨‍💻 Sobre mí</h2>

        {/* Perfil profesional */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2">📌 Perfil profesional</h3>
          <p className="text-gray-300 text-base leading-relaxed">
            Egresado de Ingeniería de Sistemas con sólidos conocimientos en soporte técnico, redes, desarrollo web y análisis de datos. Domino el inglés a nivel avanzado y busco desarrollarme en un entorno profesional remoto o presencial donde pueda aplicar mis habilidades técnicas, aportar valor a la empresa y obtener experiencia certificada para completar mi proceso de titulación.
          </p>
        </div>

        {/* Formación académica */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2">🎓 Formación académica</h3>
          <ul className="text-gray-300 text-base space-y-1">
            <li>🎓 Ingeniería de Sistemas – UTP, Lima (2010 – 2018)</li>
            <li>📘 Inglés Avanzado – ICPNA (2019 – 2021)</li>
            <li>📘 Methodology for TFL – ICPNA (2021 – 2022)</li>
            <li>💻 Desarrollo Web Full Stack – FreeCodeCamp (2022 – 2025)</li>
            <li>🛠️ Técnico en Ensamblaje de PC – IPAL (2009 – 2010)</li>
          </ul>
        </div>

        {/* Conocimientos técnicos */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2">💻 Conocimientos técnicos</h3>
          <ul className="text-gray-300 text-base space-y-1">
            <li>🖥️ Soporte: Windows/Linux, instalación, redes LAN/WiFi, backups, seguridad</li>
            <li>🌐 Frontend: HTML, CSS, JavaScript, React, Next.js</li>
            <li>⚙️ Backend: Node.js, Java</li>
            <li>🗄️ Bases de datos: SQL, MongoDB</li>
            <li>📊 Visualización: Power BI</li>
            <li>🔧 Control de versiones: Git</li>
            <li>📎 Microsoft Office: Word, Excel avanzado</li>
          </ul>
        </div>

        {/* Habilidades blandas */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold mb-2">🤝 Habilidades blandas</h3>
          <ul className="text-gray-300 text-base space-y-1">
            <li>✅ Responsabilidad</li>
            <li>✅ Comunicación efectiva</li>
            <li>✅ Adaptabilidad al cambio</li>
          </ul>
        </div>

        {/* Objetivo profesional */}
        <div className="mb-10">
          <h3 className="text-xl font-semibold mb-2">🎯 Objetivo profesional</h3>
          <p className="text-gray-300 text-base leading-relaxed">
            Obtener experiencia laboral certificada para completar mi bachillerato y seguir creciendo como profesional, contribuyendo con soluciones efectivas y alineadas a los objetivos de la empresa.
          </p>
        </div>

        {/* Botón de descarga */}
        <a
          href="/CV_Jordan_Tejada_2025.pdf"
          download
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded transition"
        >
          📄 Descargar CV
        </a>
      </div>
    </section>
  );
}
