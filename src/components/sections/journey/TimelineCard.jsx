import { motion } from "framer-motion";

function TimelineCard({ item, index }) {
  const Icon = item.icon;
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
      className={`group relative flex ${
        isLeft ? "md:justify-start" : "md:justify-end"
      }`}
    >
      {/* Timeline Dot */}
      <div
        className="
          absolute
          left-6
          top-8
          z-20
          flex
          h-14
          w-14
          -translate-x-1/2
          items-center
          justify-center
          rounded-full
          border-4
          border-[#050505]
          bg-red-500
          text-white
          shadow-[0_0_30px_rgba(239,68,68,0.45)]
          transition-all
          duration-300
          group-hover:scale-110
          md:left-1/2
        "
      >
        <Icon size={22} />
      </div>

      {/* Card */}
      <div
        tabIndex={0}
        className={`
          ml-16
          w-full
          rounded-2xl
          border
          border-zinc-800
          bg-white/5
          p-6
          backdrop-blur-md
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-red-500/50
          hover:bg-white/[0.07]
          hover:shadow-[0_0_40px_rgba(239,68,68,0.18)]
          md:ml-0
          md:w-[45%]
          focus:outline-none
          focus:ring-2
          focus:ring-red-500/50
          focus:ring-offset-2
          focus:ring-offset-[#050505]
          ${isLeft ? "md:mr-auto" : "md:ml-auto"}
        `}
      >
        <span className="text-sm font-semibold uppercase tracking-wider text-red-500">
          {item.date}
        </span>

        <h3 className="mt-2 text-2xl font-semibold text-white">
          {item.title}
        </h3>

        <p className="mt-3 text-zinc-400">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default TimelineCard;