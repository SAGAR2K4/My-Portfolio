import { ArrowUpRight } from "lucide-react";

function Button({
  children = "Resume",
  icon = true,
  onClick,
}) {
  return (
    <button
      onClick={onClick}
      className="
      group
      inline-flex
      items-center
      gap-2
      rounded-full
      bg-linear-to-r
      from-red-500
      to-red-600
      px-6
      py-3
      text-sm
      font-semibold
      text-white
      transition-all
      duration-300
      hover:-translate-y-1
      hover:shadow-[0_10px_35px_rgba(239,68,68,0.35)]
    "
    >
      {children}

      {icon && (
        <ArrowUpRight
          size={18}
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
        />
      )}
    </button>
  );
}

export default Button;