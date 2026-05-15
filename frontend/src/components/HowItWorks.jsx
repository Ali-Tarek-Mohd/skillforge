function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-7xl px-6 py-16">
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 md:p-10">
        <h2 className="text-3xl font-bold md:text-4xl">How it works</h2>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <Step number="01" title="Create a project" />
          <Step number="02" title="Add tasks and technologies" />
          <Step number="03" title="Track progress and showcase it" />
        </div>
      </div>
    </section>
  );
}

function Step({ number, title }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-6">
      <p className="text-sm font-bold text-indigo-300">{number}</p>
      <h3 className="mt-3 text-xl font-bold">{title}</h3>
    </div>
  );
}

export default HowItWorks;