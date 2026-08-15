import { motion } from "framer-motion";
import Button from "../../common/Button";
import SocialLinks from "./SocialLinks";


const container = {
  hidden: {
    opacity: 0,
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};



function HeroContent() {
  return (
    <motion.div
      className="max-w-2xl"
      variants={container}
      initial="hidden"
      animate="show"
    >

      <motion.p 
        variants={item}
        className="mb-2 text-lg font-medium text-red-500">
        👋 Hello, I'm
      </motion.p>

      <motion.h1
        variants={item}
        className="mb-5 text-5xl font-extrabold leading-tight text-white md:text-6xl lg:text-7xl"
      >
        Sagar <span className="text-red-500">Sondge</span>
      </motion.h1>

      <h2 className="mb-6 text-2xl font-semibold text-zinc-300 md:text-3xl">
        Frontend Developer
      </h2>

      <p className="mb-6 max-w-xl text-lg leading-8 text-zinc-400">
        Passionate about building responsive web applications,
        creating beautiful user experiences, and ensuring software
        quality through modern testing practices.
      </p>

      <div className="flex flex-wrap gap-5">
        <Button>Hire Me</Button>

        <Button variant="secondary">
          Download Resume
        </Button>
      </div>

      <motion.div variants={item}>
        <SocialLinks />
      </motion.div>
    </motion.div>
  );
}

export default HeroContent;