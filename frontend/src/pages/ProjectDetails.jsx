import { Link, useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ConfirmModal from "../components/ConfirmModal";
import ProjectQualityScore from "../components/projects/ProjectQualityScore";
import TechnologyBadges from "../components/projects/TechnologyBadges";
import { useToast } from "../context/ToastContext";
import api from "../services/api";
import { isValidGithubUrl, isValidWebUrl } from "../utils/urlValidation";

function ProjectDetails() {
  const { showToast } = useToast();

  const { projectId } = useParams();
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [taskInput, setTaskInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editError, setEditError] = useState("");

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    type: null,
    id: null,
    title: "",
    message: "",
  });

  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    status: "Planning",
    technologies: "",
    githubUrl: "",
    liveUrl: "",
  });

  async function fetchProject() {
    try {
      const response = await api.get("/projects");
      const foundProject = response.data.find(
        (item) => item.id === Number(projectId)
      );

      if (!foundProject) {
        setProject(null);
        return;
      }

      setProject(foundProject);

      setEditForm({
        title: foundProject.title,
        description: foundProject.description,
        status: foundProject.status,
        technologies: foundProject.technologies || "",
        githubUrl: foundProject.githubUrl || "",
        liveUrl: foundProject.liveUrl || "",
      });
    } catch (error) {
      console.error("Failed to fetch project:", error);
      showToast("Failed to load project details.", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProject();
  }, [projectId]);

  function startEditing() {
    setEditError("");
    setIsEditing(true);
  }

  function cancelEditing() {
    setEditError("");
    setIsEditing(false);

    if (project) {
      setEditForm({
        title: project.title,
        description: project.description,
        status: project.status,
        technologies: project.technologies || "",
        githubUrl: project.githubUrl || "",
        liveUrl: project.liveUrl || "",
      });
    }
  }

  async function handleUpdateProject() {
    setEditError("");

    if (!editForm.title.trim()) {
      setEditError("Project title is required.");
      showToast("Project title is required.", "error");
      return;
    }

    if (!editForm.description.trim()) {
      setEditError("Project description is required.");
      showToast("Project description is required.", "error");
      return;
    }

    if (editForm.githubUrl.trim() && !isValidGithubUrl(editForm.githubUrl)) {
      setEditError(
        "GitHub URL must be a real GitHub repository link, for example: https://github.com/username/project-name"
      );
      showToast("Please enter a valid GitHub repository link.", "error");
      return;
    }

    if (editForm.liveUrl.trim() && !isValidWebUrl(editForm.liveUrl)) {
      setEditError(
        "Live demo URL must be a valid website link and cannot be example.com."
      );
      showToast("Please enter a valid live demo URL.", "error");
      return;
    }

    try {
      await api.put(`/projects/${projectId}`, {
        title: editForm.title.trim(),
        description: editForm.description.trim(),
        status: editForm.status,
        technologies: editForm.technologies.trim(),
        githubUrl: editForm.githubUrl.trim(),
        liveUrl: editForm.liveUrl.trim(),
      });

      setIsEditing(false);
      await fetchProject();
      showToast("Project updated successfully.");
    } catch (error) {
      setEditError(error.response?.data?.message || "Failed to update project.");
      console.error("Failed to update project:", error);
      showToast("Failed to update project.", "error");
    }
  }

  async function handleAddTask() {
    if (!taskInput.trim()) {
      showToast("Task title cannot be empty.", "error");
      return;
    }

    try {
      await api.post(`/projects/${projectId}/tasks`, {
        title: taskInput.trim(),
      });

      setTaskInput("");
      await fetchProject();
      showToast("Task added successfully.");
    } catch (error) {
      console.error("Failed to add task:", error);
      showToast("Failed to add task.", "error");
    }
  }

  async function handleToggleTask(taskId) {
    try {
      await api.patch(`/tasks/${taskId}/toggle`);
      await fetchProject();
      showToast("Task status updated.");
    } catch (error) {
      console.error("Failed to toggle task:", error);
      showToast("Failed to update task.", "error");
    }
  }

  function openDeleteProjectModal() {
    setDeleteModal({
      isOpen: true,
      type: "project",
      id: Number(projectId),
      title: "Delete project?",
      message:
        "This will permanently delete the project and all of its tasks. This action cannot be undone.",
    });
  }

  function openDeleteTaskModal(taskId) {
    setDeleteModal({
      isOpen: true,
      type: "task",
      id: taskId,
      title: "Delete task?",
      message:
        "This will permanently delete this task and update the project progress.",
    });
  }

  function closeDeleteModal() {
    setDeleteModal({
      isOpen: false,
      type: null,
      id: null,
      title: "",
      message: "",
    });
  }

  async function confirmDelete() {
    if (deleteModal.type === "project") {
      await handleDeleteProject();
    }

    if (deleteModal.type === "task") {
      await handleDeleteTask(deleteModal.id);
    }

    closeDeleteModal();
  }

  async function handleDeleteTask(taskId) {
    try {
      await api.delete(`/tasks/${taskId}`);
      await fetchProject();
      showToast("Task deleted successfully.");
    } catch (error) {
      console.error("Failed to delete task:", error);
      showToast("Failed to delete task.", "error");
    }
  }

  async function handleDeleteProject() {
    try {
      await api.delete(`/projects/${projectId}`);
      showToast("Project deleted successfully.");
      navigate("/projects");
    } catch (error) {
      console.error("Failed to delete project:", error);
      showToast("Failed to delete project.", "error");
    }
  }

  if (loading) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <p className="text-slate-300">Loading project details...</p>
        </div>
      </main>
    );
  }

  if (!project) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-red-300">
            Not Found
          </p>

          <h1 className="mt-3 text-3xl font-bold">Project not found</h1>

          <p className="mt-3 text-slate-300">
            This project does not exist or does not belong to your account.
          </p>

          <Link
            to="/projects"
            className="mt-6 inline-flex rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400"
          >
            Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  const totalTasks = project.tasks.length;
  const completedTasks = project.tasks.filter((task) => task.completed).length;

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      {/* Back navigation */}
      <div className="mb-8">
        <Link
          to="/projects"
          className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
        >
          ← Back to Projects
        </Link>
      </div>

      {/* Project hero */}
      <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
        {isEditing ? (
          <div>
            {/* Edit project header */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
                  Edit Project
                </p>

                <h1 className="mt-3 text-4xl font-bold">
                  Update project details
                </h1>

                <p className="mt-3 text-slate-400">
                  Change the project title, status, technologies, links, or
                  description.
                </p>
              </div>
            </div>

            {editError && (
              <div className="mb-5 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
                {editError}
              </div>
            )}

            {/* Edit project form */}
            <div className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Project title
                  </label>
                  <input
                    type="text"
                    value={editForm.title}
                    onChange={(event) =>
                      setEditForm({
                        ...editForm,
                        title: event.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none focus:border-indigo-400"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-300">
                    Status
                  </label>
                  <select
                    value={editForm.status}
                    onChange={(event) =>
                      setEditForm({
                        ...editForm,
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
                  value={editForm.description}
                  onChange={(event) =>
                    setEditForm({
                      ...editForm,
                      description: event.target.value,
                    })
                  }
                  rows="4"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none focus:border-indigo-400"
                ></textarea>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Technologies
                </label>
                <input
                  type="text"
                  placeholder="Example: React, Node.js, Express, Prisma"
                  value={editForm.technologies}
                  onChange={(event) =>
                    setEditForm({
                      ...editForm,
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
                    value={editForm.githubUrl}
                    onChange={(event) =>
                      setEditForm({
                        ...editForm,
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
                    value={editForm.liveUrl}
                    onChange={(event) =>
                      setEditForm({
                        ...editForm,
                        liveUrl: event.target.value,
                      })
                    }
                    className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={handleUpdateProject}
                  className="rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400"
                >
                  Save Changes
                </button>

                <button
                  onClick={cancelEditing}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 font-semibold text-white transition hover:bg-white/[0.08]"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
                  Project Details
                </p>

                <h1 className="mt-3 text-4xl font-bold md:text-5xl">
                  {project.title}
                </h1>

                <p className="mt-5 text-lg leading-8 text-slate-300">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:min-w-[210px]">
                <span className="w-fit rounded-full bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300">
                  {project.status}
                </span>

                <button
                  onClick={startEditing}
                  className="rounded-xl border border-indigo-400/20 bg-indigo-500/10 px-5 py-3 font-semibold text-indigo-200 transition hover:bg-indigo-500/20"
                >
                  Edit Project
                </button>

                <button
                  onClick={openDeleteProjectModal}
                  className="rounded-xl border border-red-400/20 bg-red-500/10 px-5 py-3 font-semibold text-red-300 transition hover:bg-red-500/20"
                >
                  Delete Project
                </button>
              </div>
            </div>

            {/* Technologies */}
            <div className="mt-8">
              <p className="mb-3 text-sm font-semibold text-slate-300">
                Technologies
              </p>
              <TechnologyBadges technologies={project.technologies} />
            </div>

            {/* Progress */}
            <div className="mt-8">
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

            {/* Summary cards */}
            <div className="mt-8 grid gap-4 md:grid-cols-4">
              <DetailStat title="Tasks" value={`${completedTasks} / ${totalTasks}`} />
              <DetailStat title="Owner" value={project.user?.name || "Unknown"} />
              <DetailStat
                title="GitHub"
                value={project.githubUrl ? "Added" : "Missing"}
              />
              <DetailStat
                title="Live Demo"
                value={project.liveUrl ? "Added" : "Missing"}
              />
            </div>
          </>
        )}
      </section>

      {!isEditing && (
        <>
          {/* Project quality score */}
          <section className="mt-8">
            <ProjectQualityScore project={project} />
          </section>

          {/* Links section */}
          <section className="mt-8 grid gap-6 lg:grid-cols-2">
            <LinkCard
              title="GitHub Repository"
              value={project.githubUrl || "No GitHub link added yet"}
              available={Boolean(project.githubUrl)}
              url={project.githubUrl}
            />

            <LinkCard
              title="Live Demo"
              value={project.liveUrl || "No live demo link added yet"}
              available={Boolean(project.liveUrl)}
              url={project.liveUrl}
            />
          </section>

          {/* Task manager */}
          <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
                  Tasks
                </p>
                <h2 className="mt-2 text-3xl font-bold">Project task list</h2>
                <p className="mt-2 text-slate-400">
                  Add, complete, or delete tasks. Project progress updates
                  automatically.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                placeholder="Add a new task..."
                value={taskInput}
                onChange={(event) => setTaskInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleAddTask();
                  }
                }}
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
              />

              <button
                onClick={handleAddTask}
                className="rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400"
              >
                Add Task
              </button>
            </div>

            {project.tasks.length > 0 ? (
              <div className="mt-6 space-y-3">
                {project.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-4"
                  >
                    <button
                      onClick={() => handleToggleTask(task.id)}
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
                      onClick={() => openDeleteTaskModal(task.id)}
                      className="rounded-full bg-red-500/10 px-3 py-1 text-sm font-semibold text-red-300 transition hover:bg-red-500/20"
                    >
                      Delete
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-white/10 bg-white/[0.02] p-6">
                <h3 className="text-xl font-bold">No tasks yet</h3>
                <p className="mt-2 text-slate-400">
                  Add your first task to begin tracking project progress.
                </p>
              </div>
            )}
          </section>
        </>
      )}

      <ConfirmModal
        isOpen={deleteModal.isOpen}
        title={deleteModal.title}
        message={deleteModal.message}
        confirmText="Delete"
        cancelText="Cancel"
        variant="danger"
        onConfirm={confirmDelete}
        onCancel={closeDeleteModal}
      />
    </main>
  );
}

function DetailStat({ title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-2 break-words text-xl font-bold text-white">{value}</p>
    </div>
  );
}

function LinkCard({ title, value, available, url }) {
  if (available) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 transition hover:bg-white/[0.06]"
      >
        <p className="text-sm text-slate-400">{title}</p>
        <p className="mt-2 break-words font-semibold text-indigo-300">
          {value}
        </p>
        <p className="mt-3 text-sm text-slate-500">Open link →</p>
      </a>
    );
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-2 text-slate-400">{value}</p>
    </div>
  );
}

export default ProjectDetails;