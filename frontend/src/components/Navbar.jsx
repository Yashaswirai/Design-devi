import React from "react";
import { Link } from "react-router-dom";
const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-transparent">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link to="/" className="group inline-flex items-center gap-3">
          {/* Bot icon placeholder */}
          <span
            aria-label="Design Devi icon placeholder"
            className="grid h-10 w-10 place-items-center overflow-hidden rounded-xl border border-dashed border-white/30 bg-white/5 text-white/60 shadow-sm backdrop-blur-sm"
          >
            {/* You can drop your SVG/icon here */}
            <img src="/designDevi.jpg" alt="logo" className="w-full h-full object-cover object-center"/>
          </span>
          <div>
            <div className="text-xl font-semibold tracking-tight text-white">
              Design Devi
            </div>
            <div className="text-xs text-white/60">Your AI design copilot</div>
          </div>
        </Link>

        <div className="hidden gap-6 text-sm text-white/80 md:flex">
          <a href="#features" className="hover:text-white transition-colors">
            Features
          </a>
          <a href="#how" className="hover:text-white transition-colors">
            How it works
          </a>
          <a href="#faq" className="hover:text-white transition-colors">
            FAQ
          </a>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/bot"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white shadow transition hover:bg-indigo-400"
          >
            Start designing
            <span aria-hidden>→</span>
          </Link>
        </div>
      </nav>
    </header>
  );
};
export default Navbar;
