import { FaReact, FaNodeJs } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiTypescript,  } from "react-icons/si";

function About() {
  const techIcons = [
    { name: "React", icon: <FaReact className="text-blue-500" /> },
    { name: "Next.js", icon: <SiNextdotjs className="text-black dark:text-gray-900" />, },
    { name: "Tailwind", icon: <SiTailwindcss className="text-cyan-500" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-700" /> },
    { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
   /*  { name: "GitHub", icon: <FaGithub className="text-gray-800 dark:text-gray-900" />,}, */
];

  return (
    <div className="mt-12">
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-y-6">
        {techIcons.map((tech, index) => (
          <div
            key={index}
            className="flex flex-col items-center hover:scale-110 transition-transform"
          >
            <div className="text-4xl">{tech.icon}</div>
            <span className="text-sm text-gray-400 mt-2 text-center">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
