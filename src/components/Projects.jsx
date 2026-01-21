import ProjectCard from "./ProjectCard";

const projects = [
  {
    image: "/assets/project1.png",
    title: "Portfolio Website",
    description: "A personal portfolio built with React.",
    tech: "React, Tailwind, Framer Motion",
    github: "https://github.com/username/portfolio",
    demo: "https://portfolio-demo.com"
  },
  {
    image: "/assets/project2.png",
    title: "Todo App",
    description: "A simple todo app with persistent state.",
    tech: "React, LocalStorage",
    github: "https://github.com/username/todo",
    demo: "https://todo-demo.com"
  }
];

const Projects = () => (
  <section id="projects" className="p-10">
    <h2 className="text-2xl font-bold mb-4">Projects</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map(p => <ProjectCard key={p.title} {...p} />)}
    </div>
  </section>
);

export default Projects;
