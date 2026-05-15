function InfoCard({ title, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-sm text-slate-400">{title}</p>
      <p className="mt-1 break-words font-semibold text-white">{value}</p>
    </div>
  );
}

export default InfoCard;