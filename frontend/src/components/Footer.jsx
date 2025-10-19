import React from "react";

const Footer = () => {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-white/5">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-white/60 sm:flex-row">
        <p>© {new Date().getFullYear()} Design Devi. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-white">
            Privacy
          </a>
          <a href="#" className="hover:text-white">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
