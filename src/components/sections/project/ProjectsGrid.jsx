import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { projectsData } from "../../../data/projectsData";

function ProjectsGrid() {
  return (
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
      {projectsData.map((project, index) => (
        <motion.div
          key={project.id}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 0.6,
            delay: index * 0.15,
          }}
        >
          <ProjectCard project={project} />
        </motion.div>
      ))}
    </div>
  );
}

export default ProjectsGrid;