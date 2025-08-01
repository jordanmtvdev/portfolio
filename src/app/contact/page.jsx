export const metadata = {
  title: "Contact | Jordan Tejada",
  description: "Ponte en contacto con Jordan para proyectos o consultas.",
};

export default function ContactPage() {
  return (
    <section className="bg-black text-white py-20 px-4 fade">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-cneter">
          📬Contacto
        </h2>
        <p className="text-gray-400 text-center mb-12">
          ¿Tienes un proyecto, consulta o propuesta? Llena el formulario y me
          pondré en contacto contigo
        </p>
        <form className="space-y-6">
          <div>
            <label
              htmlFor="nombre"
              className="block text-sm font-medium text-gray-300 mb-1"
            >
              Nombre
            </label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              className="w-full bg-white/5 border-white/10 rounded px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              placeholder="Tu nombre"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-300 mb-1"
            >
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
              placeholder="tucorreo@ejemplo.com"
            />
          </div>

          <div>
            <label
              htmlFor="mensaje"
              className="block text-sm font-medium text-gray-300 mb-1"
            >
              Mensaje
            </label>
            <textarea
              name="mensaje"
              id="mensaje"
              rows="5"
              className="w-full bg-white/5 border border-white/10 rounded px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none"
              placeholder="Escribe tu mensaje aquí..."
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 transition text-white font-semibold px-6 py-2 rounded"
          >
            Enviar mensaje
          </button>
        </form>
      </div>
    </section>
  );
}
