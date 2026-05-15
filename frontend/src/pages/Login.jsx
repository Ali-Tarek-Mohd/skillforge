import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser, saveAuthData } from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      const data = await loginUser({
        email: formData.email.trim(),
        password: formData.password,
      });

      saveAuthData(data.token, data.user);
      navigate("/projects");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to login.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[calc(100vh-81px)] bg-slate-950 px-6 py-16 text-white">
      <section className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Left auth content */}
        <div>
          <p className="mb-4 inline-block rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
            Welcome back
          </p>

          <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
            Login to your project dashboard.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Continue organizing your projects, improving your progress, and
            building a portfolio that actually looks intentional.
          </p>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-sm font-semibold text-indigo-200">
              What happens after login?
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li>• Your projects are loaded from the database.</li>
              <li>• New projects are saved under your account.</li>
              <li>• Tasks and progress are linked to your own dashboard.</li>
            </ul>
          </div>
        </div>

        {/* Login form */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-indigo-950/40">
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
            <div className="mb-6">
              <h2 className="text-3xl font-bold">Login</h2>
              <p className="mt-2 text-sm text-slate-400">
                Enter your details to access your dashboard.
              </p>
            </div>

            {error && (
              <div className="mb-4 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid gap-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(event) =>
                    setFormData({ ...formData, email: event.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Password
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(event) =>
                    setFormData({ ...formData, password: event.target.value })
                  }
                  placeholder="Your password"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-400">
              No account yet?{" "}
              <Link to="/register" className="font-semibold text-indigo-300 hover:text-indigo-200">
                Create one
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;