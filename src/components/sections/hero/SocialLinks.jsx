import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { socialLinks } from "../../../data/socialLinks";

const icons = {
  mail: Mail,
  github: FaGithub,
  linkedin: FaLinkedin,
};

function SocialLinks() {
  return (
    <div className="mt-5 flex items-center gap-5">
      {socialLinks.map((item) => {
        const Icon = icons[item.icon];

        return (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.name}
            className="rounded-full border border-white/10 p-3 text-zinc-400 transition-all duration-300 hover:-translate-y-1 hover:border-red-500 hover:text-red-500"
          >
            <Icon size={20} />
          </a>
        );
      })}
    </div>
  );
}

export default SocialLinks;