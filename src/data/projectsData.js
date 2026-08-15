import portfolioImage from "../assets/projects/portfolio.png";
import weatherImage from "../assets/projects/weather.png";
import todoImage from "../assets/projects/todo.png";

export const projectsData = [
  {
    id: 1,
    title: "Portfolio Website",
    description:
      "A modern personal portfolio built using React, Tailwind CSS, and Framer Motion with responsive design and smooth animations.",
    image: portfolioImage,
    tech: ["React", "Tailwind", "Framer Motion"],
    github: "#",
    live: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Weather App",
    description:
      "Weather application that fetches real-time weather data using an API and displays current conditions with a clean UI.",
    image: weatherImage,
    tech: ["HTML", "CSS", "JavaScript"],
    github: "#",
    live: "#",
    featured: false,
  },
  {
    id: 3,
    title: "To-Do App",
    description:
      "Task management application with add, edit, delete, and completed task functionality.",
    image: todoImage,
    tech: ["React", "CSS"],
    github: "#",
    live: "#",
    featured: false,
  },
];