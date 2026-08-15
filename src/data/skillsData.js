import {
  Monitor,
  Code2,
  Wrench,
  BookOpen,
} from "lucide-react";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
  FaJava,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiMysql,
  SiPostman,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

export const skillsData = [
  {
    title: "Frontend",
    icon: Monitor,
    skills: [
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "JavaScript", icon: FaJs },
      { name: "React", icon: FaReact },
      { name: "Tailwind", icon: SiTailwindcss },
      { name: "Bootstrap", icon: FaBootstrap },
    ],
  },
  {
    title: "Languages",
    icon: Code2,
    skills: [
      { name: "JavaScript", icon: FaJs },
      { name: "Java", icon: FaJava },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: [
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "VS Code", icon: VscVscode  },
    ],
  },
  {
    title: "Currently Learning",
    icon: BookOpen,
    skills: [
      { name: "Manual Testing", icon: BookOpen },
      { name: "SQL", icon: SiMysql },
      { name: "API Testing", icon: SiPostman },
      { name: "Java", icon: FaJava },
    ],
  },
];