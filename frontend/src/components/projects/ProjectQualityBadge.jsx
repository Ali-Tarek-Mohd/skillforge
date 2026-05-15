import {
  calculateQualityScore,
  getScoreStatus,
} from "../../utils/projectQuality";

function ProjectQualityBadge({ project }) {
  const result = calculateQualityScore(project);
  const status = getScoreStatus(result.score);

  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">Quality Score</p>
          <p className="mt-1 text-xl font-bold text-white">{result.score}%</p>
        </div>

        <span
          className={`rounded-full border px-3 py-1 text-sm font-semibold ${status.badgeClass}`}
        >
          {status.label}
        </span>
      </div>

      <div className="mt-3 h-2 rounded-full bg-slate-800">
        <div
          className={`h-2 rounded-full transition-all ${status.barColor}`}
          style={{ width: `${result.score}%` }}
        ></div>
      </div>
    </div>
  );
}

export default ProjectQualityBadge;