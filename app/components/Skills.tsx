const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Python",
  "C++",
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-24 px-6 bg-gray-950 text-white"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-black border border-gray-800 rounded-2xl p-6 text-center hover:border-white transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}