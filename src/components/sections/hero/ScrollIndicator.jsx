import { motion } from "framer-motion";

function ScrollIndicator() {
  const scrollToAbout = () => {
    document
      .getElementById("about")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.button
      onClick={scrollToAbout}
      aria-label="Scroll to About section"
      animate={{ y: [0, 10, 0] }}
      transition={{
        duration: 1.8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
    >
      <div className="flex flex-col items-center">

        <div className="flex h-12 w-7 justify-center rounded-full border-2 border-zinc-500 transition-colors duration-300 hover:border-red-500">

          <motion.div
            animate={{ y: [4, 18, 4] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="mt-1 h-2.5 w-2.5 rounded-full bg-red-500"
          />

        </div>

      </div>
    </motion.button>
  );
}

export default ScrollIndicator;