import React from "react";

const Features = () => {
  const items = [
    {
      title: "Generate concepts",
      desc: "Turn prompts into moodboards, palettes, and layout directions.",
      color: "bg-indigo-500/15",
    },
    {
      title: "Iterate visually",
      desc: "Ask for variations, refine spacing, and explore typography fast.",
      color: "bg-emerald-500/15",
    },
    {
      title: "Export to code",
      desc: "Hand off responsive components with sensible Tailwind classes.",
      color: "bg-sky-500/15",
    },
  ];

  return (
    <section id="features" className="mx-auto max-w-7xl px-6 pb-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-2xl font-semibold text-white sm:text-3xl">
          What Design Devi can do
        </h2>
        <p className="mt-3 text-white/70">
          A few ways your new AI design partner speeds up the craft.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((f, i) => (
          <div
            key={i}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 text-white/90 transition hover:bg-white/10"
          >
            <div
              className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg ${f.color} text-white/80`}
            >
              <span className="text-sm">★</span>
            </div>
            <h3 className="text-lg font-semibold text-white">{f.title}</h3>
            <p className="mt-1 text-sm text-white/70">{f.desc}</p>
            <div className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-white/10 opacity-0 blur-xl transition group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
