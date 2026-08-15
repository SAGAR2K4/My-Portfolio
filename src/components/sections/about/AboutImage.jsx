import { motion } from "framer-motion";


function AboutImage() {
  return (
    <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="flex justify-center"
    >

      <div className="relative">

        {/* Glow Effect */}
        <div className="absolute inset-0 -z-10 rounded-3xl bg-red-500/10 blur-3xl" />

        {/* Image Card */}
        <div className="flex h-112.5 w-85 items-center justify-center rounded-3xl border border-red-500/20 bg-zinc-900 shadow-[0_0_60px_rgba(239,68,68,0.15)]">

          <span className="text-lg font-medium text-zinc-500">
            Profile Image
          </span>

        </div>

      </div>

    </motion.div>
  );
}

export default AboutImage;