import React from "react";

const DecorativeBlobs = () => {
  return (
    <>
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
    </>
  );
};

export default DecorativeBlobs;
