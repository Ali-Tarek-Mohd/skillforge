import { useEffect, useState } from "react";
import ConfirmModal from "../components/ConfirmModal";
import ProjectCard from "../components/projects/ProjectCard";
import ProjectForm from "../components/projects/ProjectForm";
import { useToast } from "../context/ToastContext";
import api from "../services/api";
import { isValidGithubUrl, isValidWebUrl } from "../utils/urlValidation";

function Projects() {
  const { showToast } = useToast();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [taskInputs, setTaskInputs] = useState({});
  const [editingProjectId, setEditingProjectId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [projectFormError, setProjectFormError] = useState("");

  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    type: null,
    id: null,
    title: "",
    message: "",
  });

  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    status: "Planning",
    technologies: "",
    githubUrl: "",
    liveUrl: "",
  });

  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    status: "Planning",
    technologies: "",
    githubUrl: "",
    liveUrl: "",
  });

  // Fetches all projects from the backend API
  async function fetchProjects() {
    try {
      const response = await api.get("/projects");
      setProjects(response.data);
    } catch (error) {
      console.error("Failed to fetch projects:", error);
      showToast("Failed to load projects.", "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  // Creates a new project using the form at the top of the page
  async function handleCreateProject(event) {
    event.preventDefault();
    setProjectFormError("");

    if (!projectForm.title.trim()) {
      setProjectFormError("Project title is required.");
      showToast("Project title is required.", "error");
      return;
    }

    if (!projectForm.description.trim()) {
      setProjectFormError("Project description is required.");
      showToast("Project description is required.", "error");
      return;
    }

    if (
      projectForm.githubUrl.trim() &&
      !isValidGithubUrl(projectForm.githubUrl)
    ) {
      setProjectFormError(
        "GitHub URL must be a real GitHub repository link, for example: https://github.com/username/project-name"
      );
      showToast("Please enter a valid GitHub repository link.", "error");
      return;
    }

    if (projectForm.liveUrl.trim() && !isValidWebUrl(projectForm.liveUrl)) {
      setProjectFormError(
        "Live demo URL must be a valid website link and cannot be example.com."
      );
      showToast("Please enter a valid live demo URL.", "error");
      return;
    }

    try {
      await api.post("/projects", {
        title: projectForm.title.trim(),
        description: projectForm.description.trim(),
        status: projectForm.status,
        technologies: projectForm.technologies.trim(),
        progress: 0,
        githubUrl: projectForm.githubUrl.trim(),
        liveUrl: projectForm.liveUrl.trim(),
      });

      setProjectForm({
        title: "",
        description: "",
        status: "Planning",
        technologies: "",
        githubUrl: "",
        liveUrl: "",
      });

      await fetchProjects();
      showToast("Project created successfully.");
    } catch (error) {
      setProjectFormError(
        error.response?.data?.message || "Failed to create project."
      );
      console.error("Failed to create project:", error);
      showToast("Failed to create project.", "error");
    }
  }

  // Opens the edit form and fills it with the selected project's data
  function startEditingProject(project) {
    setEditingProjectId(project.id);

    setEditForm({
      title: project.title,
      description: project.description,
      status: project.status,
      technologies: project.technologies || "",
      githubUrl: project.githubUrl || "",
      liveUrl: project.liveUrl || "",
    });
  }

  // Closes the edit form and resets the edit state
  function cancelEditingProject() {
    setEditingProjectId(null);

    setEditForm({
      title: "",
      description: "",
      status: "Planning",
      technologies: "",
      githubUrl: "",
      liveUrl: "",
    });
  }

  // Saves edited project details to the backend
  async function handleUpdateProject(projectId) {
    if (!editForm.title.trim()) {
      showToast("Project title is required.", "error");
      return;
    }

    if (!editForm.description.trim()) {
      showToast("Project description is required.", "error");
      return;
    }

    if (editForm.githubUrl.trim() && !isValidGithubUrl(editForm.githubUrl)) {
      showToast("Please enter a valid GitHub repository link.", "error");
      return;
    }

    if (editForm.liveUrl.trim() && !isValidWebUrl(editForm.liveUrl)) {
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

      cancelEditingProject();
      await fetchProjects();
      showToast("Project updated successfully.");
    } catch (error) {
      console.error("Failed to update project:", error);
      showToast("Failed to update project.", "error");
    }
  }

  // Opens project delete confirmation modal
  function openDeleteProjectModal(projectId) {
    setDeleteModal({
      isOpen: true,
      type: "project",
      id: projectId,
      title: "Delete project?",
      message:
        "This will permanently delete the project and all of its tasks. This action cannot be undone.",
    });
  }

  // Opens task delete confirmation modal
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

  // Closes confirmation modal
  function closeDeleteModal() {
    setDeleteModal({
      isOpen: false,
      type: null,
      id: null,
      title: "",
      message: "",
    });
  }

  // Runs the delete action after confirmation
  async function confirmDelete() {
    if (deleteModal.type === "project") {
      await handleDeleteProject(deleteModal.id);
    }

    if (deleteModal.type === "task") {
      await handleDeleteTask(deleteModal.id);
    }

    closeDeleteModal();
  }

  // Deletes a project and refreshes the dashboard
  async function handleDeleteProject(projectId) {
    try {
      await api.delete(`/projects/${projectId}`);
      await fetchProjects();
      showToast("Project deleted successfully.");
    } catch (error) {
      console.error("Failed to delete project:", error);
      showToast("Failed to delete project.", "error");
    }
  }

  // Adds a new task to a specific project
  async function handleAddTask(projectId) {
    const title = taskInputs[projectId];

    if (!title || title.trim() === "") {
      showToast("Task title cannot be empty.", "error");
      return;
    }

    try {
      await api.post(`/projects/${projectId}/tasks`, {
        title: title.trim(),
      });

      setTaskInputs({
        ...taskInputs,
        [projectId]: "",
      });

      await fetchProjects();
      showToast("Task added successfully.");
    } catch (error) {
      console.error("Failed to add task:", error);
      showToast("Failed to add task.", "error");
    }
  }

  // Toggles a task between Todo and Done
  async function handleToggleTask(taskId) {
    try {
      await api.patch(`/tasks/${taskId}/toggle`);
      await fetchProjects();
      showToast("Task status updated.");
    } catch (error) {
      console.error("Failed to toggle task:", error);
      showToast("Failed to update task.", "error");
    }
  }

  // Deletes a task from a project
  async function handleDeleteTask(taskId) {
    try {
      await api.delete(`/tasks/${taskId}`);
      await fetchProjects();
      showToast("Task deleted successfully.");
    } catch (error) {
      console.error("Failed to delete task:", error);
      showToast("Failed to delete task.", "error");
    }
  }

  // Keeps track of each project's task input separately
  function handleTaskInputChange(projectId, value) {
    setTaskInputs({
      ...taskInputs,
      [projectId]: value,
    });
  }

  // Filters projects by search text and status
  const filteredProjects = projects.filter((project) => {
    const searchText = searchTerm.toLowerCase();

    const matchesSearch =
      project.title.toLowerCase().includes(searchText) ||
      project.description.toLowerCase().includes(searchText) ||
      (project.technologies || "").toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "All" || project.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      {/* Page header */}
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
          Projects
        </p>

        <h1 className="mt-3 text-4xl font-bold md:text-5xl">
          Your project dashboard
        </h1>

        <p className="mt-4 max-w-2xl text-slate-300">
          View your saved projects, progress, owners, and task completion from
          the database.
        </p>
      </div>

      {/* Create project section */}
      <ProjectForm
        projectForm={projectForm}
        setProjectForm={setProjectForm}
        onCreateProject={handleCreateProject}
        formError={projectFormError}
      />

      {/* Search and filter section */}
      <section className="mb-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-bold">Find projects faster</h2>
            <p className="mt-1 text-sm text-slate-400">
              Search by title, description, or technology, then filter by
              project status.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400 sm:w-72"
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="rounded-xl border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none focus:border-indigo-400"
            >
              <option value="All">All statuses</option>
              <option value="Planning">Planning</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Paused">Paused</option>
            </select>
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <DashboardStat title="Total Projects" value={projects.length} />
          <DashboardStat title="Showing" value={filteredProjects.length} />
          <DashboardStat title="Filter" value={statusFilter} />
        </div>
      </section>

      {/* Project list */}
      {loading ? (
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <p className="text-slate-300">Loading projects...</p>
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          {/* Empty dashboard state */}
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
              Empty Dashboard
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              Your first project is waiting.
            </h2>

            <p className="mt-3 leading-7 text-slate-300">
              Use the form above to create your first project. Once it is
              created, you can add tasks, track progress, edit details, and
              build a cleaner portfolio record.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <EmptyStateCard
              title="Create"
              text="Add the project title, description, status, technologies, and useful links."
            />

            <EmptyStateCard
              title="Track"
              text="Break the project into tasks and mark them complete."
            />

            <EmptyStateCard
              title="Showcase"
              text="Turn your project into a portfolio-ready case study."
            />
          </div>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          {/* Empty search result state */}
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
              No Matches
            </p>

            <h2 className="mt-3 text-3xl font-bold">
              No projects match your search.
            </h2>

            <p className="mt-3 leading-7 text-slate-300">
              Try changing the search text or selecting a different status
              filter.
            </p>

            <button
              onClick={() => {
                setSearchTerm("");
                setStatusFilter("All");
              }}
              className="mt-5 rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400"
            >
              Clear filters
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              projectNumber={index + 1}
              taskInput={taskInputs[project.id] || ""}
              isEditing={editingProjectId === project.id}
              editForm={editForm}
              setEditForm={setEditForm}
              onStartEdit={startEditingProject}
              onCancelEdit={cancelEditingProject}
              onUpdateProject={handleUpdateProject}
              onDeleteProject={openDeleteProjectModal}
              onTaskInputChange={handleTaskInputChange}
              onAddTask={handleAddTask}
              onToggleTask={handleToggleTask}
              onDeleteTask={openDeleteTaskModal}
            />
          ))}
        </div>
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

function DashboardStat({ title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-1 text-xl font-bold text-white">{value}</p>
    </div>
  );
}

function EmptyStateCard({ title, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
    </div>
  );
}

export default Projects;