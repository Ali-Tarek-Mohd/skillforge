function TechnologyBadges({ technologies }) {
  if (!technologies) {
    return (
      <p className="text-sm text-slate-400">
        No technologies added yet.
      </p>
    );
  }

  const techList = technologies
    .split(",")
    .map((tech) => tech.trim())
    .filter(Boolean);

  if (techList.length === 0) {
    return (
      <p className="text-sm text-slate-400">
        No technologies added yet.
      </p>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {techList.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-200"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

export default TechnologyBadges;