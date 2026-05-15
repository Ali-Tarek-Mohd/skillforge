import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";
import { isAuthenticated } from "../services/authService";

function DashboardPreview() {
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const loggedIn = isAuthenticated();

  useEffect(() => {
    async function fetchProjects() {
      if (!loggedIn) {
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/projects");

        if (response.data.length > 0) {
          setProject(response.data[0]);
        }
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, [loggedIn]);

  if (loading) {
    return (
      <PreviewShell>
        <p className="text-slate-300">Loading project data...</p>
      </PreviewShell>
    );
  }

  if (!loggedIn) {
    return (
      <PreviewShell>
        <EmptyPreview
          label="Project workspace"
          title="Your dashboard starts here."
          text="Create an account to start tracking projects, tasks, progress, and portfolio-ready details."
          buttonText="Create Account"
          buttonLink="/register"
        />
      </PreviewShell>
    );
  }

  if (!project) {
    return (
      <PreviewShell>
        <EmptyPreview
          label="Current Project"
          title="No projects yet"
          text="Create your first project from the dashboard and it will appear here as your active project preview."
          buttonText="Create your first project"
          buttonLink="/projects"
        />
      </PreviewShell>
    );
  }

  const totalTasks = project.tasks.length;
  const completedTasks = project.tasks.filter((task) => task.completed).length;

  return (
    <PreviewShell>
      {/* Project preview header */}
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">Current Project</p>
          <h2 className="mt-1 text-2xl font-bold">{project.title}</h2>
        </div>

        <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
          {project.status}
        </span>
      </div>

      {/* Progress preview */}
      <div className="mb-6">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-slate-300">Progress</span>
          <span className="font-semibold text-white">{project.progress}%</span>
        </div>

        <div className="h-3 rounded-full bg-slate-800">
          <div
            className="h-3 rounded-full bg-indigo-500"
            style={{ width: `${project.progress}%` }}
          ></div>
        </div>
      </div>

      {/* Project summary */}
      <div className="grid gap-4 sm:grid-cols-2">
        <DashboardCard title="Tasks" value={`${completedTasks} / ${totalTasks}`} />
        <DashboardCard title="Owner" value={project.user?.name || "Unknown"} />
        <DashboardCard title="GitHub" value={project.githubUrl ? "Added" : "Missing"} />
        <DashboardCard title="Live Demo" value={project.liveUrl ? "Added" : "Missing"} />
      </div>

      <div className="mt-5 rounded-2xl border border-indigo-400/20 bg-indigo-400/10 p-4">
        <p className="text-sm font-semibold text-indigo-200">
          Project description
        </p>
        <p className="mt-1 text-sm text-slate-300">{project.description}</p>
      </div>
    </PreviewShell>
  );
}

function PreviewShell({ children }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-2xl shadow-indigo-950/40">
      <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
        {children}
      </div>
    </div>
  );
}

function EmptyPreview({ label, title, text, buttonText, buttonLink }) {
  return (
    <div>
      <p className="text-sm text-slate-400">{label}</p>
      <h2 className="mt-2 text-2xl font-bold">{title}</h2>
      <p className="mt-3 leading-7 text-slate-300">{text}</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <MiniStat title="Projects" value="0" />
        <MiniStat title="Tasks" value="0" />
        <MiniStat title="Progress" value="0%" />
      </div>

      <Link
        to={buttonLink}
        className="mt-5 inline-flex rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
      >
        {buttonText}
      </Link>
    </div>
  );
}

function MiniStat({ title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-xs text-slate-400">{title}</p>
      <p className="mt-1 text-lg font-bold text-white">{value}</p>
    </div>
  );
}

function DashboardCard({ title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-1 break-words font-semibold text-white">{value}</p>
    </div>
  );
}

export default DashboardPreview;