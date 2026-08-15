import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";

function ProjectCard({ project }) {
  return (
    <div
      tabIndex={0}
      className="
        group
        overflow-hidden
        rounded-2xl
        border
        border-zinc-800/80
        bg-white/5
        backdrop-blur-md
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-red-500/40
        hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]
        focus:outline-none
        focus:ring-2
        focus:ring-red-500/50
        focus:ring-offset-2
        focus:ring-offset-[#050505]
      "
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Gradient */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

        {/* Hover Overlay */}
        <div
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
            gap-4
            bg-black/70
            opacity-0
            transition-all
            duration-500
            group-hover:opacity-100
          "
        >
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              rounded-full
              bg-white/10
              p-4
              text-white
              backdrop-blur-md
              transition-all
              duration-300
              hover:scale-110
              hover:bg-red-500
            "
          >
            <FaGithub size={22} />
          </a>

          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            className="
              rounded-full
              bg-white/10
              p-4
              text-white
              backdrop-blur-md
              transition-all
              duration-300
              hover:scale-110
              hover:bg-red-500
            "
          >
            <ExternalLink size={22} />
          </a>
        </div>

        {/* Featured Badge */}
        {project.featured && (
          <div
            className="
              absolute
              left-4
              top-4
              rounded-full
              bg-red-500
              px-3
              py-1
              text-xs
              font-semibold
              uppercase
              tracking-wider
              text-white
              shadow-lg
            "
          >
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="mb-3 text-2xl font-semibold text-white">
          {project.title}
        </h3>

        <p className="mb-5 min-h-18 text-zinc-400">
          {project.description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="
                rounded-full
                border
                border-red-500/20
                bg-red-500/10
                px-3
                py-1.5
                text-xs
                font-medium
                text-red-300
                transition-all
                duration-300
                hover:border-red-500
                hover:bg-red-500/20
                hover:text-white
              "
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;