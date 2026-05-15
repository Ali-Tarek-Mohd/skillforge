import {
  calculateQualityScore,
  getScoreStatus,
} from "../../utils/projectQuality";

function ProjectQualityScore({ project }) {
  const result = calculateQualityScore(project);
  const scoreStatus = getScoreStatus(result.score);

  return (
    <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      {/* Quality score header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
            Quality Score
          </p>

          <h2 className="mt-2 text-3xl font-bold">
            Portfolio readiness check
          </h2>

          <p className="mt-2 text-slate-400">
            This score checks how complete and presentable this project is for a
            portfolio, GitHub, or CV.
          </p>
        </div>

        <div className="rounded-3xl border border-indigo-400/20 bg-indigo-500/10 px-6 py-5 text-center">
          <p className="text-sm text-indigo-200">Score</p>
          <p className="mt-1 text-4xl font-bold text-white">{result.score}%</p>

          <p className={`mt-2 text-sm font-semibold ${scoreStatus.textColor}`}>
            {scoreStatus.label}
          </p>
        </div>
      </div>

      {/* Score progress bar */}
      <div className="mt-6">
        <div className="mb-2 flex justify-between text-sm">
          <span className="text-slate-400">Readiness level</span>
          <span className={scoreStatus.textColor}>{scoreStatus.label}</span>
        </div>

        <div className="h-3 rounded-full bg-slate-800">
          <div
            className={`h-3 rounded-full transition-all ${scoreStatus.barColor}`}
            style={{ width: `${result.score}%` }}
          ></div>
        </div>
      </div>

      {/* Strengths and suggestions */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
          <h3 className="font-semibold text-white">What looks good</h3>

          {result.strengths.length > 0 ? (
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {result.strengths.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-slate-400">
              Add more project details to build up this section.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-5">
          <h3 className="font-semibold text-white">Suggestions</h3>

          {result.suggestions.length > 0 ? (
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {result.suggestions.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-emerald-300">
              Nice work. This project looks well prepared.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProjectQualityScore;