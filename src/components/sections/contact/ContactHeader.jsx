import { motion } from "framer-motion";

function ContactHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-red-500">
        Contact
      </p>

      <h2 className="text-4xl font-bold text-white md:text-5xl">
        Let's Connect
      </h2>

      <p className="mx-auto mt-6 max-w-2xl text-zinc-400">
        I'm always open to discussing frontend development, software testing,
        internships, freelance work, and new opportunities. Feel free to reach
        out!
      </p>
    </motion.div>
  );
}

export default ContactHeader;