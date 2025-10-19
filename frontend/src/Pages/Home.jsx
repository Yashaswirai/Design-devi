import React from "react";
import DecorativeBlobs from "../components/DecorativeBlobs";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Footer from "../components/Footer";
import LiquidEther from "../constants/LiquidEther";
const Home = () => {
  return (
    <div className="min-h-svh bg-gray-950 bg-[radial-gradient(1200px_800px_at_100%_-10%,rgba(99,102,241,0.25),transparent),radial-gradient(1000px_600px_at_-10%_110%,rgba(16,185,129,0.2),transparent)] relative overflow-hidden">
      {/* LiquidEther background layer */}
      <LiquidEther
        className="inset-0 z-0"
        style={{ position: "absolute", top: 0, right: 0, bottom: 0, left: 0 }}
        colors={["#5227FF", "#FF9FFC", "#B19EEF"]}
        mouseForce={20}
        cursorSize={100}
        useGlobalInput={true}
        isViscous={false}
        viscous={30}
        iterationsViscous={32}
        iterationsPoisson={32}
        resolution={0.5}
        isBounce={false}
        autoDemo={true}
        autoSpeed={0.5}
        autoIntensity={2.2}
        takeoverDuration={0.25}
        autoResumeDelay={3000}
        autoRampDuration={0.6}
      />
      <DecorativeBlobs />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Features />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
