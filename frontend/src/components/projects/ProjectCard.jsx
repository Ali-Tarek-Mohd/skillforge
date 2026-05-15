import { Link } from "react-router-dom";
import InfoCard from "./InfoCard";
import ProjectEditForm from "./ProjectEditForm";
import ProjectQualityBadge from "./ProjectQualityBadge";
import TaskList from "./TaskList";
import TechnologyBadges from "./TechnologyBadges";

function ProjectCard({
  project,
  projectNumber,
  taskInput,
  isEditing,
  editForm,
  setEditForm,
  onStartEdit,
  onCancelEdit,
  onUpdateProject,
  onDeleteProject,
  onTaskInputChange,
  onAddTask,
  onToggleTask,
  onDeleteTask,
}) {
  const totalTasks = project.tasks.length;
  const completedTasks = project.tasks.filter((task) => task.completed).length;

  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-xl shadow-slate-950/30">
      {isEditing ? (
        <ProjectEditForm
          project={project}
          editForm={editForm}
          setEditForm={setEditForm}
          onUpdateProject={onUpdateProject}
          onCancelEdit={onCancelEdit}
        />
      ) : (
        <>
          {/* Project header */}
          <div className="flex flex-col gap-5 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-medium text-indigo-300">
                Project {projectNumber}
              </p>

              <h2 className="mt-2 text-2xl font-bold">{project.title}</h2>

              <p className="mt-4 leading-7 text-slate-300">
                {project.description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:min-w-[170px] sm:items-end">
              <span className="w-fit rounded-full bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-300">
                {project.status}
              </span>

              <div className="grid w-full gap-2">
                <Link
                  to={`/projects/${project.id}`}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-white/[0.08]"
                >
                  View Details
                </Link>

                <button
                  onClick={() => onStartEdit(project)}
                  className="rounded-xl border border-indigo-400/20 bg-indigo-500/10 px-4 py-2 text-sm font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
                >
                  Edit Project
                </button>

                <button
                  onClick={() => onDeleteProject(project.id)}
                  className="rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
                >
                  Delete Project
                </button>
              </div>
            </div>
          </div>

          {/* Technologies */}
          <div className="mt-5">
            <p className="mb-3 text-sm font-semibold text-slate-300">
              Technologies
            </p>
            <TechnologyBadges technologies={project.technologies} />
          </div>

          {/* Quality score preview */}
          <div className="mt-6">
            <ProjectQualityBadge project={project} />
          </div>

          {/* Progress bar */}
          <div className="mt-6">
            <div className="mb-2 flex justify-between text-sm">
              <span className="text-slate-300">Progress</span>
              <span className="font-semibold text-white">
                {project.progress}%
              </span>
            </div>

            <div className="h-3 rounded-full bg-slate-800">
              <div
                className="h-3 rounded-full bg-indigo-500 transition-all"
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>

          {/* Project summary cards */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <InfoCard title="Tasks" value={`${completedTasks} / ${totalTasks}`} />
            <InfoCard title="Owner" value={project.user?.name || "Unknown"} />
            <InfoCard
              title="GitHub"
              value={project.githubUrl ? "Added" : "Missing"}
            />
            <InfoCard
              title="Live Demo"
              value={project.liveUrl ? "Added" : "Missing"}
            />
          </div>

          {/* External project links */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                Open GitHub
              </a>
            ) : (
              <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-3 text-center text-sm text-slate-400">
                No GitHub link
              </div>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-indigo-400/20 bg-indigo-500/10 px-4 py-3 text-center text-sm font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
              >
                Open Demo
              </a>
            ) : (
              <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] px-4 py-3 text-center text-sm text-slate-400">
                No live demo
              </div>
            )}
          </div>

          {/* Project task manager */}
          <TaskList
            project={project}
            taskInput={taskInput}
            onTaskInputChange={onTaskInputChange}
            onAddTask={onAddTask}
            onToggleTask={onToggleTask}
            onDeleteTask={onDeleteTask}
          />
        </>
      )}
    </article>
  );
}

export default ProjectCard;