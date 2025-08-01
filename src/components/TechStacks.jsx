import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaBootstrap,
} from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiExpress } from "react-icons/si";

const tech = [
  { icon: <FaHtml5 className="text-orange-500" />, name: "HTML" },
  { icon: <FaCss3Alt className="text-blue-500" />, name: "CSS" },
  { icon: <FaJsSquare className="text-yellow-300" />, name: "JavaScript" },
  { icon: <FaReact className="text-cyan-400" />, name: "React" },
  { icon: <SiNextdotjs className="text-white" />, name: "Next.js" },
  { icon: <SiTailwindcss className="text-sky-400" />, name: "Tailwind" },
  { icon: <FaBootstrap className="text-purple-500" />, name: "Bootstrap" },
  { icon: <FaNodeJs className="text-green-500" />, name: "Node.js" },
  { icon: <SiExpress className="text-gray-300" />, name: "Express" },
];

export default function TechStack() {
  return (
    <section className="bg-white text-black dark:bg-black dark:text-white py-16 px-4">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
        Tecnologías que uso
      </h2>
      <div className="flex flex-wrap justify-center gap-8">
        {tech.map((item, index) => (
          <div
            key={index}
            className="flex flex-col items-center space-y-2 hover:scale-110 transform transition duration-300"
          >
            <div className="text-5xl">{item.icon}</div>
            <span className="text-sm text-gray-400">{item.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
