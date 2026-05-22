"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThreeVanCanvas from "@/components/ThreeVanCanvas";
import SimulationMap from "@/components/SimulationMap";
import ActiveTrips from "@/components/ActiveTrips";
import Notifications from "@/components/Notifications";
import { useApp } from "@/context/AppContext";
import { motion } from "framer-motion";
import { MapPin, Navigation, ShieldCheck, CheckCircle2, ChevronRight, PlayCircle, RotateCcw } from "lucide-react";

// Inline statistics counter component
function StatCounter({ target, label, suffix = "" }: { target: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // 60 FPS
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.ceil(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="flex flex-col items-center justify-center text-center p-6 bg-white border border-[#4F200D]/5 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300">
      <span className="text-3xl md:text-4xl font-black text-[#FF8400] tracking-tight">
        {count.toLocaleString()}{suffix}
      </span>
      <span className="text-xs font-bold text-[#4F200D]/60 tracking-wider uppercase mt-1">
        {label}
      </span>
    </div>
  );
}

export default function LandingPage() {
  const { 
    cmsContent, 
    simulationState, 
    startSimulation, 
    resetSimulation, 
    currentStep 
  } = useApp();

  // Milestone descriptions and icons matching the user request
  const milestones = [
    {
      title: "Trip Started",
      desc: 'Receive an instant notification: "The school van has started the trip."',
      icon: Navigation,
      step: 1,
    },
    {
      title: "Live Tracking",
      desc: "Watch the van's location move in real-time on our high-fidelity SVG telemetry map.",
      icon: MapPin,
      step: 2,
    },
    {
      title: "10-Min Alert",
      desc: 'Get a "Get Ready" push alert when the van enters the circular geofence 10 minutes away.',
      icon: ClockIcon,
      step: 3,
    },
    {
      title: "Boarding Alert",
      desc: 'Instant verification notification: "Your child has boarded the van." details check.',
      icon: CheckCircle2,
      step: 4,
    },
    {
      title: "Attendance Logs",
      desc: "Attendance is automatically marked in the system using automated smart boarding.",
      icon: ShieldCheck,
      step: 5,
    },
    {
      title: "Arrival At School",
      desc: 'Final reassuring parent notification: "Your child has safely reached school campus."',
      icon: CheckCircle2,
      step: 6,
    },
  ];

  // Custom local clock icon component since lucide-react clock can be imported
  function ClockIcon(props: any) {
    return (
      <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    );
  }

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F6F1E9] overflow-x-hidden selection:bg-[#FF8400] selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:py-24">
        {/* Decorative background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 radial-glow pointer-events-none opacity-40" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Heading Copy */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="inline-flex items-center gap-2 bg-[#FFD93D]/30 border border-[#FFD93D]/60 px-4 py-2 rounded-full w-fit">
                <span className="flex h-2 w-2 rounded-full bg-[#FF8400] animate-ping" />
                <span className="text-2xs font-extrabold tracking-widest text-[#4F200D] uppercase">
                  Logistics Redefined
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#4F200D] tracking-tight leading-[1.05] font-display">
                {cmsContent.heroTitle}
              </h1>

              <p className="text-base md:text-lg text-[#4F200D]/80 leading-relaxed max-w-xl">
                {cmsContent.heroSubtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <Link
                  href="#simulation"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#4F200D] px-8 py-4 text-sm font-black tracking-wider text-[#F6F1E9] shadow-lg shadow-[#4F200D]/20 hover:bg-[#FF8400] hover:shadow-[#FF8400]/20 transition-all hover:scale-[1.02] active:scale-[0.98] duration-300"
                >
                  Live Simulation
                  <ChevronRight className="h-4 w-4" />
                </Link>
                
                <Link
                  href="/admin"
                  className="flex items-center justify-center gap-2 rounded-xl bg-white border border-[#4F200D]/15 px-8 py-4 text-sm font-black tracking-wider text-[#4F200D] shadow-sm hover:border-[#FF8400]/40 transition-all duration-300"
                >
                  Launch Control Panel
                </Link>
              </div>

              {/* Quick telemetry logs snippet */}
              <div className="flex gap-8 border-t border-[#4F200D]/10 pt-6 mt-4">
                <div className="flex flex-col">
                  <span className="text-2xs font-black text-[#4F200D]/40 tracking-wider uppercase">Active Fleet</span>
                  <span className="text-lg font-black text-[#4F200D]">12 Smart Vans</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xs font-black text-[#4F200D]/40 tracking-wider uppercase">OBD Sensors</span>
                  <span className="text-lg font-black text-[#4F200D]">100% Calibrated</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-2xs font-black text-[#4F200D]/40 tracking-wider uppercase">Geofences</span>
                  <span className="text-lg font-black text-[#4F200D]">Activated</span>
                </div>
              </div>
            </div>

            {/* Right Column: 3D Interactive WebGL Scene */}
            <div className="lg:col-span-6 h-[320px] md:h-[500px] relative">
              <ThreeVanCanvas />
            </div>

          </div>
        </div>
      </section>

      {/* Animated Statistics Counters Section */}
      <section className="py-12 bg-white/50 border-y border-[#4F200D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StatCounter target={18400} label="Safe School Trips Completed" suffix="+" />
            <StatCounter target={99} label="On-Time Departure Rate" suffix=".2%" />
            <StatCounter target={100} label="Parent Peace Of Mind Rating" suffix="%" />
          </div>
        </div>
      </section>

      {/* Simulation Workspace (Centerpiece Tracking Map + Parent Roster Actions) */}
      <section id="simulation" className="py-20 md:py-24 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative flex flex-col gap-12">
          
          {/* Section Headers */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 bg-[#FF8400]/10 text-[#FF8400] px-3 py-1 rounded-full w-fit text-2xs font-bold tracking-wider uppercase">
                Interactive Workspace
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-[#4F200D] tracking-tight">
                Live GPS Vector Route & Parent Interface
              </h2>
              <p className="text-sm md:text-base text-[#4F200D]/60 max-w-xl">
                Observe the live simulation in real-time below. Start, pause, or reset the transport session. Toggling a child's absence automatically modifies the routing node grids!
              </p>
            </div>

            {/* Simulation controls directly on page */}
            <div className="flex items-center gap-3">
              {simulationState !== "running" ? (
                <button
                  onClick={startSimulation}
                  className="flex items-center gap-2 rounded-xl bg-[#FF8400] px-5 py-3 text-xs font-black tracking-wider text-[#F6F1E9] shadow-md shadow-[#FF8400]/25 transition-all hover:scale-105"
                >
                  <PlayCircle className="h-4 w-4" />
                  {simulationState === "paused" ? "Resume Trip" : "Start Live Trip"}
                </button>
              ) : (
                <div className="flex items-center gap-3">
                  <div className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 ring-4 ring-emerald-500/30 animate-pulse" />
                  <span className="text-xs font-black text-[#4F200D] uppercase tracking-widest animate-pulse">
                    Live Session Active
                  </span>
                </div>
              )}

              <button
                onClick={resetSimulation}
                className="flex items-center gap-2 rounded-xl bg-white border border-[#4F200D]/10 px-5 py-3 text-xs font-black tracking-wider text-[#4F200D] shadow-sm hover:border-[#FF8400]/40 transition-all duration-300"
              >
                <RotateCcw className="h-4 w-4" />
                Reset Route
              </button>
            </div>
          </div>

          {/* Interactive Map Vector telemetry */}
          <SimulationMap />

          {/* Student Roster attendance and driver profile cards */}
          <ActiveTrips />

        </div>
      </section>

      {/* Interactive Milestones Journey Roadmap Timeline */}
      <section className="py-20 md:py-24 bg-[#EFEAE2]/60 border-t border-[#4F200D]/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col items-center text-center gap-2 mb-16">
            <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
              Parent Journey Roadmap
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-[#4F200D] tracking-tight">
              Six Safe Steps of the School Commute
            </h2>
            <p className="text-sm text-[#4F200D]/60 max-w-lg mt-1">
              Every phase of the journey is highly calibrated. See how VanLink connects communication at every critical milestone.
            </p>
          </div>

          {/* Roadmap Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {milestones.map((milestone, idx) => {
              const Icon = milestone.icon;
              const isActive = currentStep === milestone.step;
              const isPast = currentStep > milestone.step;

              return (
                <div
                  key={idx}
                  className={`flex flex-col gap-4 p-6 rounded-2xl border transition-all duration-300 ${
                    isActive
                      ? "bg-white border-[#FF8400] shadow-xl shadow-[#FF8400]/5 scale-[1.03]"
                      : isPast
                      ? "bg-white/80 border-[#22c55e]/20 opacity-80"
                      : "bg-white/50 border-[#4F200D]/5 opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 ${
                        isActive
                          ? "bg-[#FF8400] text-white shadow-md shadow-[#FF8400]/20"
                          : isPast
                          ? "bg-[#22c55e]/15 text-[#22c55e]"
                          : "bg-[#4F200D]/5 text-[#4F200D]/60"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <span
                      className={`text-3xs font-black tracking-widest uppercase ${
                        isActive
                          ? "text-[#FF8400]"
                          : isPast
                          ? "text-[#22c55e]"
                          : "text-[#4F200D]/40"
                      }`}
                    >
                      {isActive ? "LIVE NOW" : isPast ? "COMPLETE" : `STEP 0${idx + 1}`}
                    </span>
                  </div>

                  <div className="flex flex-col gap-1 mt-2">
                    <h4 className="text-base font-black text-[#4F200D]">
                      {milestone.title}
                    </h4>
                    <p className="text-xs font-semibold text-[#4F200D]/60 leading-relaxed">
                      {milestone.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <Footer />
      
      {/* Floating Notifications Drawer */}
      <Notifications />
    </div>
  );
}
