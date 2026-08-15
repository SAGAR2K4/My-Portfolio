import { motion } from "framer-motion";

function HeroImage() {
  return (
    <div className="flex justify-center">
      <motion.div
        animate={{
          y: [0, -15, 0],
          scale: [1, 1.02, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: "loop",
          ease: "easeInOut",
        }}
        className="relative"
      >

      <div className="absolute inset-0 -z-10 rounded-full bg-red-500/10 " />
      <div className="flex h-96 w-96 items-center justify-center rounded-full border border-red-500/20 bg-zinc-900 shadow-[0_0_80px_rgba(239,68,68,0.15)] transition-shadow duration-500 hover:shadow-[0_0_120px_rgba(239,68,68,0.3)]">
        <span className="text-zinc-500 text-lg font-medium">
          Hero Illustration
        </span>
      </div>

    </motion.div>
    </div>
  );
}

export default HeroImage;