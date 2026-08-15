import Button from "../../common/Button";
import Stats from "./Stats";
import { motion } from "framer-motion";

function AboutContent() {
  return (
    <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="max-w-2xl"
    >

      <p className="mb-2 text-lg font-medium text-red-500">
        About Me
      </p>

      <h2 className="mb-6 text-4xl font-extrabold leading-tight text-white md:text-5xl">
        Passionate Developer,
        <span className="text-red-500"> Continuous Learner</span>
      </h2>

      <p className="mb-5 text-lg leading-8 text-zinc-400">
        I'm Sagar Sondge, a Frontend Developer who enjoys building
        responsive, modern, and user-friendly web applications using
        React, JavaScript, and Tailwind CSS.
      </p>

      <p className="mb-8 text-lg leading-8 text-zinc-400">
        Alongside frontend development, I'm actively learning Manual
        Software Testing and Java to strengthen my understanding of
        software quality. As a fresher, I'm focused on building real
        projects, improving my skills every day, and preparing for my
        first professional opportunity.
      </p>

      <Button>
        Download Resume
      </Button>

      <Stats />

    </motion.div>
  );
}

export default AboutContent;