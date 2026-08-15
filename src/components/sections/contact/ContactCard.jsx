import { motion } from "framer-motion";

function ContactCard({ item }) {
  const Icon = item.icon;

  const content = (
    <div
      className="
        group
        flex
        items-center
        gap-5
        rounded-2xl
        border
        border-zinc-800
        bg-white/5
        p-6
        backdrop-blur-md
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-red-500/40
        hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]
      "
    >
      <div
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-xl
          bg-red-500/10
          text-red-500
          transition-transform
          duration-300
          group-hover:scale-110
        "
      >
        <Icon size={24} />
      </div>

      <div>
        <p className="text-sm uppercase tracking-wider text-zinc-500">
          {item.title}
        </p>

        <p className="mt-1 text-lg font-medium text-white">
          {item.value}
        </p>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {item.href ? (
        <a
          href={item.href}
          className="block focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:ring-offset-2 focus:ring-offset-[#050505] rounded-2xl"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </motion.div>
  );
}

export default ContactCard;