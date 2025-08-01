export const metadata = {
  title: "Proyectos | Jordan Tejada",
  description:
    "Explora proyectos fullstack desarrollados por Jordan, incluyendo dashboards, CRUDs y autenticación JWT.",
};

const projects = [
  {
    title: "App de Tareas",
    description: "CRUD completo con conexión a MongoDB y deploy fullstack",
    tech: ["React", "Vite", "Node.js", "Express", "MongoDB"],
    link: "https://todo-frontend-fawn-xi.vercel.app/",
    image: "/projects/todo-app.webp",
  },
  {
    title: "Admin Dashboard JWT",
    description:
      "Panel de administración con login, register, autenticación JWT, control de usuarios y conexión a MongoDB.",
    tech: ["Next.js", "Tailwind", "Node.js", "Express", "MongoDB", "JWT"],
    link: "https://dashboard-frontend-sepia-five.vercel.app/",
    image: "/projects/admin-dashboard.webp",
  },
  {
    title: "App de Tareas",
    description: "CRUD completo con autenticación.",
    tech: ["Node.js", "Express", "MongoDB"],
    link: "https://github.com/tuusuario/todo-app",
  },
];

export default function ProjectsPage() {
  return (
    <section className="bg-black text-white py-20 px-4 fade">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          📁 Proyectos
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white/5 border border-white/10 backdrop-blur-sm p-6 rounded-xl shadow-xl transition hover:scale-105 hover:border-blue-500 h-full flex flex-col justify-between"
            >
              {project.image && (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-40 object-cover mb-4 rounded-lg border border-white/10 hover:opacity-90 hover:brightness-110"
                />
              )}
              <div>
                <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-300 text-sm mb-6">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 text-sm pt-4 mt-auto border-t border-white/10">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 rounded-full border border-white/20 bg-white/10 text-gray-300 transition-colors hover:bg-white hover:text-black"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
