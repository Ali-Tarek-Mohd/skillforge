import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser, saveAuthData } from "../services/authService";

function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.password) {
      setError("Please fill in all fields.");
      return;
    }

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const data = await registerUser({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });

      saveAuthData(data.token, data.user);
      navigate("/projects");
    } catch (error) {
      setError(error.response?.data?.message || "Failed to create account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-[calc(100vh-81px)] bg-slate-950 px-6 py-16 text-white">
      <section className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Left auth content */}
        <div>
          <p className="mb-4 inline-block rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-2 text-sm text-indigo-200">
            Start building with structure
          </p>

          <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
            Create your SkillForge account.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Save your projects, track your tasks, and build a cleaner portfolio
            dashboard that grows with you.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <BenefitCard title="Private dashboard" text="Only see your own projects." />
            <BenefitCard title="Real progress" text="Tasks update progress automatically." />
            <BenefitCard title="Portfolio ready" text="Organize projects for GitHub and CVs." />
            <BenefitCard title="Built to expand" text="Authentication, APIs, and database included." />
          </div>
        </div>

        {/* Register form */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-indigo-950/40">
          <div className="rounded-2xl border border-white/10 bg-slate-900/80 p-6">
            <div className="mb-6">
              <h2 className="text-3xl font-bold">Register</h2>
              <p className="mt-2 text-sm text-slate-400">
                Create an account to manage your own projects.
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
                  Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(event) =>
                    setFormData({ ...formData, name: event.target.value })
                  }
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
                />
              </div>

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
                  placeholder="At least 6 characters"
                  className="w-full rounded-xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none placeholder:text-slate-500 focus:border-indigo-400"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 rounded-xl bg-indigo-500 px-5 py-3 font-semibold text-white transition hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-400">
              Already have an account?{" "}
              <Link to="/login" className="font-semibold text-indigo-300 hover:text-indigo-200">
                Login
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function BenefitCard({ title, text }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-1 text-sm leading-6 text-slate-400">{text}</p>
    </div>
  );
}

export default Register;