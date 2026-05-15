import { Link } from "react-router-dom";
import DashboardPreview from "./DashboardPreview";
import { isAuthenticated } from "../services/authService";

function Hero() {
  const loggedIn = isAuthenticated();

  return (
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
      <div>
        <p className="mb-5 inline-block rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm text-indigo-200">
          Build better projects, not messy folders
        </p>

        <h1 className="max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
          Plan, track, and showcase your coding projects.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          SkillForge helps developers organize their ideas, manage tasks, track
          progress, and create clean project showcase pages for GitHub, CVs, and
          job applications.
        </p>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link
            to={loggedIn ? "/projects" : "/register"}
            className="rounded-2xl bg-indigo-500 px-6 py-3 text-center font-semibold text-white transition hover:bg-indigo-400"
          >
            Start building
          </Link>

          <button className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
            View on GitHub
          </button>
        </div>
      </div>

      <DashboardPreview />
    </section>
  );
}

export default Hero;