function SkillCard({ skill }) {
  const CategoryIcon = skill.icon;

  return (
    <div
      tabIndex={0}
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-zinc-800/80
        bg-white/5
        backdrop-blur-md
        p-6
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-red-500/40
        hover:shadow-[0_0_30px_rgba(239,68,68,0.15)]
        focus:outline-none
        focus:ring-2
        focus:ring-red-500/50
        focus:ring-offset-2
        focus:ring-offset-[#050505]
      "
    >
      {/* Top Glow */}
      <div
        className="
          absolute
          inset-x-0
          top-0
          h-1
          scale-x-0
          bg-linear-to-r
          from-transparent
          via-red-500
          to-transparent
          transition-transform
          duration-500
          group-hover:scale-x-100
        "
      />

      {/* Header */}
      <div className="mb-6 flex items-center gap-4">
        <div
          className="
            rounded-xl
            bg-red-500/10
            p-3
            transition-all
            duration-300
            group-hover:rotate-6
            group-hover:bg-red-500/20
          "
        >
          <CategoryIcon
            size={24}
            className="text-red-500 transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <h3 className="text-xl font-semibold text-white">
          {skill.title}
        </h3>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-3">
        {skill.skills.map((item) => {
          const SkillIcon = item.icon;

          return (
            <div
              key={item.name}
              className="
                flex
                items-center
                gap-2
                rounded-full
                border
                border-zinc-700
                bg-zinc-900/60
                px-4
                py-2
                text-sm
                text-zinc-300
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:border-red-500
                hover:bg-red-500/10
                hover:text-white
              "
            >
              <SkillIcon
                size={18}
                className="transition-transform duration-300 group-hover:scale-110"
              />

              <span>{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default SkillCard;