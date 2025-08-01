export default function Hero() {
  return (
    <section className="relative min-h-screen w-full ">
      {/* Imagen de fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat "
        style={{ backgroundImage: "url('/bg-hero.webp')" }}
      />

      {/* Capa oscura encima */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Contenido centrado */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center min-h-screen px-4 fade-up">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 typewriter">
          Hola, soy <span className="text-blue-500">Jordan</span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl">
          Desarrollador web especializado en crear experiencias digitales modernas con React, Next.js y Tailwind CSS.
        </p>
      </div>
    </section>
  );
}
