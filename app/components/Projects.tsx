const projects = [
  {
    title: "Portfolio Website",
    desc: "Modern responsive portfolio website.",
  },
  {
    title: "AI Project",
    desc: "Machine learning based AI application.",
  },
  {
    title: "Ecommerce Website",
    desc: "Online shopping web application.",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-black text-white"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-gray-900 p-8 rounded-3xl border border-gray-800 hover:scale-105 transition"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400">
                {project.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}