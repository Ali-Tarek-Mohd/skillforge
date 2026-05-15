function ProjectEditForm({
  project,
  editForm,
  setEditForm,
  onUpdateProject,
  onCancelEdit,
}) {
  return (
    <div className="grid gap-4">
      {/* Edit form header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">
            Editing Project #{project.id}
          </p>
          <h2 className="mt-1 text-2xl font-bold">Edit project</h2>
        </div>
      </div>

      {/* Editable project fields */}
      <input
        type="text"
        value={editForm.title}
        onChange={(event) =>
          setEditForm({
            ...editForm,
            title: event.target.value,
          })
        }
        className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none focus:border-indigo-400"
      />

      <select
        value={editForm.status}
        onChange={(event) =>
          setEditForm({
            ...editForm,
            status: event.target.value,
          })
        }
        className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none focus:border-indigo-400"
      >
        <option value="Planning">Planning</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
        <option value="Paused">Paused</option>
      </select>

      <textarea
        value={editForm.description}
        onChange={(event) =>
          setEditForm({
            ...editForm,
            description: event.target.value,
          })
        }
        rows="3"
        className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none focus:border-indigo-400"
      ></textarea>

      <input
        type="text"
        placeholder="Technologies, separated by commas"
        value={editForm.technologies}
        onChange={(event) =>
          setEditForm({
            ...editForm,
            technologies: event.target.value,
          })
        }
        className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
      />

      <input
        type="text"
        placeholder="GitHub URL"
        value={editForm.githubUrl}
        onChange={(event) =>
          setEditForm({
            ...editForm,
            githubUrl: event.target.value,
          })
        }
        className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
      />

      <input
        type="text"
        placeholder="Live demo URL"
        value={editForm.liveUrl}
        onChange={(event) =>
          setEditForm({
            ...editForm,
            liveUrl: event.target.value,
          })
        }
        className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
      />

      {/* Edit actions */}
      <div className="flex gap-3">
        <button
          onClick={() => onUpdateProject(project.id)}
          className="rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400"
        >
          Save Changes
        </button>

        <button
          onClick={onCancelEdit}
          className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 font-semibold text-white transition hover:bg-white/[0.08]"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default ProjectEditForm;