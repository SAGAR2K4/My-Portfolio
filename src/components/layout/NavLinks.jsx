import { navigation } from "../../data/navigation";

function NavLinks({
  activeSection,
  onLinkClick,
  mobile = false,
}) {
  return (
    <nav aria-label="Primary Navigation">
      <ul
        className={`flex ${
          mobile
            ? "flex-col items-center gap-8"
            : "items-center gap-8"
        }`}
      >
        {navigation.map((item, index) => (
          <li
            key={item.id}
            className="transition-all duration-500"
            style={
              mobile
                ? {
                    transitionDelay: `${index * 80}ms`,
                  }
                : undefined
            }
          >
            <a
              href={`#${item.id}`}
              onClick={onLinkClick}
              className={`
                relative
                font-medium
                transition-all
                duration-300
                hover:-translate-y-0.5
                ${
                  mobile
                    ? "py-2 text-2xl"
                    : "text-sm"
                }
                ${
                  activeSection === item.id
                    ? "text-white"
                    : "text-zinc-400 hover:text-white"
                }
              `}
            >
              {item.label}

              <span
                className={`
                  absolute
                  left-1/2
                  -bottom-2
                  h-0.75
                  rounded-full
                  bg-red-500
                  transition-all
                  duration-300
                  ease-out
                  ${
                    activeSection === item.id
                      ? "w-6 -translate-x-1/2"
                      : "w-0 -translate-x-1/2"
                  }
                `}
              />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default NavLinks;