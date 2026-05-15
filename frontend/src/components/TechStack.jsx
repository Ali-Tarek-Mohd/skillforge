function TechStack() {
  const technologies = [
    "React.js",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "Prisma",
    "SQLite",
    "Python",
  ];

  return (
    <section id="tech" className="mx-auto max-w-7xl px-6 py-16 pb-24">
      <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
        Tech Stack
      </p>

      <h2 className="mt-3 text-3xl font-bold md:text-4xl">
        Built with modern full-stack tools.
      </h2>

      <div className="mt-8 flex flex-wrap gap-3">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-medium text-slate-200"
          >
            {tech}
          </span>
        ))}
      </div>
    </section>
  );
}

export default TechStack;