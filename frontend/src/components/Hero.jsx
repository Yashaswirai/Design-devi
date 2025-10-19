import React from "react";
import { Link } from "react-router-dom";
const Hero = () => {
  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-10 md:grid-cols-2 md:py-16 lg:py-24">
      <div>
        <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70 backdrop-blur">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-amber-400 motion-safe:animate-pulse" />
          AI Design Bot — in preview
        </p>

        <h1 className="text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Design faster with
          <span className="from-orange-300 via-amber-200 to-yellow-300 bg-gradient-to-r bg-clip-text text-transparent">
            {" "}
            Design Devi
          </span>
        </h1>

        <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/80 sm:text-lg">
          Brainstorm UI ideas, generate layouts, and refine visuals with a
          collaborative AI that understands modern design systems.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            to="/bot"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-rose-600 via-orange-600 to-amber-500 px-5 py-2.5 text-sm font-medium text-white shadow transition [background-size:200%] hover:[background-position:100%] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            Try the bot
            <span aria-hidden>→</span>
          </Link>
          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-lg border border-amber-300/30 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/90 backdrop-blur transition hover:bg-amber-50/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60"
          >
            Learn more
          </a>
        </div>

        <ul className="mt-6 grid max-w-md grid-cols-2 gap-3 text-sm text-white/80">
          <li className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
            Wireframes in seconds
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-orange-400" />
            Design tokens aware
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-yellow-400" />
            Export to code
          </li>
          <li className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-rose-400" />
            Chat-first workflow
          </li>
        </ul>
      </div>

      <div className="relative">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-xl rounded-2xl border border-dashed border-amber-200/40 bg-white/5 p-3 shadow-2xl backdrop-blur-sm">
          <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-amber-200/10 to-transparent">
            <div className="w-full h-full object-fit object-cover">
              <img
                src="/designDevi.jpg"
                alt="Design Devi brand artwork"
                className="object-cover w-full h-full object-top"
              />
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-[conic-gradient(from_180deg_at_50%_50%,rgba(225,29,72,0.28),rgba(249,115,22,0.28),rgba(245,158,11,0.28),transparent_70%)] blur-2xl" />
      </div>
    </section>
  );
};

export default Hero;
