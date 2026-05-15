function TaskList({
  project,
  taskInput,
  onTaskInputChange,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}) {
  return (
    <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/50 p-4">
      {/* Task section header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-semibold">Tasks</h3>
          <p className="mt-1 text-sm text-slate-400">
            Add tasks to turn your project into smaller steps.
          </p>
        </div>

        <p className="text-sm text-slate-400">
          Click a task to update progress
        </p>
      </div>

      {/* Add task form */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          placeholder="Add a new task..."
          value={taskInput || ""}
          onChange={(event) => onTaskInputChange(project.id, event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              onAddTask(project.id);
            }
          }}
          className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
        />

        <button
          onClick={() => onAddTask(project.id)}
          className="rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400"
        >
          Add Task
        </button>
      </div>

      {/* Task list or empty task state */}
      {project.tasks.length > 0 ? (
        <div className="mt-4 space-y-2">
          {project.tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.03] px-4 py-3 transition hover:bg-white/[0.06]"
            >
              <button
                onClick={() => onToggleTask(task.id)}
                className="min-w-0 flex-1 text-left"
              >
                <span
                  className={
                    task.completed
                      ? "block truncate text-slate-400 line-through"
                      : "block truncate text-white"
                  }
                >
                  {task.title}
                </span>
              </button>

              <span
                className={
                  task.completed
                    ? "rounded-full bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300"
                    : "rounded-full bg-amber-400/10 px-3 py-1 text-sm text-amber-300"
                }
              >
                {task.completed ? "Done" : "Todo"}
              </span>

              <button
                onClick={() => onDeleteTask(task.id)}
                className="rounded-full bg-red-500/10 px-3 py-1 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-5">
          <h4 className="font-semibold text-white">No tasks yet</h4>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Add your first task to start tracking real progress for this
            project.
          </p>

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <TaskHint title="Step 1" text="Add a task" />
            <TaskHint title="Step 2" text="Mark it done" />
            <TaskHint title="Step 3" text="Watch progress update" />
          </div>
        </div>
      )}
    </div>
  );
}

function TaskHint({ title, text }) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-950/50 p-3">
      <p className="text-xs font-semibold text-indigo-300">{title}</p>
      <p className="mt-1 text-sm text-slate-400">{text}</p>
    </div>
  );
}

export default TaskList;