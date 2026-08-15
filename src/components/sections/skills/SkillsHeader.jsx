import { motion } from "framer-motion";

function SkillsHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-16 text-center"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
        My Expertise
      </p>

      <h2 className="text-4xl font-bold text-white md:text-5xl">
        Skills & Technologies
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
        I enjoy building responsive web applications while continuously
        improving my frontend development and software testing skills.
      </p>
    </motion.div>
  );
}

export default SkillsHeader;