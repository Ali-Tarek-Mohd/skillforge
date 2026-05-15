import Hero from "../components/Hero";
import BackendStatus from "../components/BackendStatus";
import FeatureCard from "../components/FeatureCard";
import HowItWorks from "../components/HowItWorks";
import TechStack from "../components/TechStack";

function Home() {
  return (
    <main>
      <Hero />
      <BackendStatus />

      <section id="features" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-300">
            Features
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            Everything you need to manage your projects properly.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard
            title="Project Dashboard"
            text="See your active projects, progress, tasks, and status from one clean dashboard."
          />
          <FeatureCard
            title="Task Tracking"
            text="Break large projects into smaller tasks so you always know what to build next."
          />
          <FeatureCard
            title="Quality Tips"
            text="Improve your README, screenshots, tech stack, and project presentation."
          />
        </div>
      </section>

      <HowItWorks />
      <TechStack />
    </main>
  );
}

export default Home;