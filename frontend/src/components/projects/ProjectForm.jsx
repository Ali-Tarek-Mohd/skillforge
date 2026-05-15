function ProjectForm({
  projectForm,
  setProjectForm,
  onCreateProject,
  formError,
}) {
  return (
    <section className="mb-10 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      {/* Form header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Create a new project</h2>
        <p className="mt-2 text-sm text-slate-400">
          Add a project to your SkillForge dashboard.
        </p>
      </div>

      {/* Validation message */}
      {formError && (
        <div className="mb-5 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
          {formError}
        </div>
      )}

      {/* Create project form */}
      <form onSubmit={onCreateProject} className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Project title
            </label>
            <input
              type="text"
              placeholder="Example: Portfolio Website"
              value={projectForm.title}
              onChange={(event) =>
                setProjectForm({
                  ...projectForm,
                  title: event.target.value,
                })
              }
              className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Status
            </label>
            <select
              value={projectForm.status}
              onChange={(event) =>
                setProjectForm({
                  ...projectForm,
                  status: event.target.value,
                })
              }
              className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none focus:border-indigo-400"
            >
              <option value="Planning">Planning</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Paused">Paused</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Project description
          </label>
          <textarea
            placeholder="Briefly describe what this project is about..."
            value={projectForm.description}
            onChange={(event) =>
              setProjectForm({
                ...projectForm,
                description: event.target.value,
              })
            }
            rows="3"
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
          ></textarea>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Technologies
          </label>
          <input
            type="text"
            placeholder="Example: React, Node.js, Express, Prisma, SQLite"
            value={projectForm.technologies}
            onChange={(event) =>
              setProjectForm({
                ...projectForm,
                technologies: event.target.value,
              })
            }
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
          />
          <p className="mt-2 text-xs text-slate-500">
            Separate each technology with a comma.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              GitHub URL
            </label>
            <input
              type="text"
              placeholder="Optional"
              value={projectForm.githubUrl}
              onChange={(event) =>
                setProjectForm({
                  ...projectForm,
                  githubUrl: event.target.value,
                })
              }
              className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Live demo URL
            </label>
            <input
              type="text"
              placeholder="Optional"
              value={projectForm.liveUrl}
              onChange={(event) =>
                setProjectForm({
                  ...projectForm,
                  liveUrl: event.target.value,
                })
              }
              className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-fit rounded-xl bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400"
        >
          Create Project
        </button>
      </form>
    </section>
  );
}

export default ProjectForm;