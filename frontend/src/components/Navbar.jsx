import { Link, useNavigate } from "react-router-dom";
import { getStoredUser, isAuthenticated, logout } from "../services/authService";

function Navbar() {
  const navigate = useNavigate();
  const loggedIn = isAuthenticated();
  const user = getStoredUser();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300">
            SF
          </div>
          <span className="text-2xl font-bold">SkillForge</span>
        </Link>

        <div className="hidden gap-8 text-sm text-slate-300 md:flex">
          <Link to="/" className="hover:text-white">
            Home
          </Link>

          {loggedIn && (
            <Link to="/projects" className="hover:text-white">
              Projects
            </Link>
          )}

          <a href="/#tech" className="hover:text-white">
            Tech Stack
          </a>
        </div>

        <div className="flex items-center gap-3">
          {loggedIn ? (
            <>
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-white">{user?.name}</p>
                <p className="text-xs text-slate-400">{user?.email}</p>
              </div>

              <button
                onClick={handleLogout}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;