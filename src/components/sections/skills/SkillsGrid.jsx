import { motion } from "framer-motion";
import SkillCard from "./SkillCard";
import { skillsData } from "../../../data/skillsData";

function SkillsGrid() {
  return (
    <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
      {skillsData.map((skill, index) => (
        <motion.div
          key={skill.title}
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.6,
            delay: index * 0.15,
          }}
        >
          <SkillCard skill={skill} />
        </motion.div>
      ))}
    </div>
  );
}

export default SkillsGrid;