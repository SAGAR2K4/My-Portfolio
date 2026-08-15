import { motion } from "framer-motion";

function JourneyHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="mb-16 text-center"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
        My Journey
      </p>

      <h2 className="text-4xl font-bold text-white md:text-5xl">
        Learning & Growth
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
        My journey of continuous learning, building projects, and progressing
        toward becoming a skilled Software QA Engineer.
      </p>
    </motion.div>
  );
}

export default JourneyHeader;