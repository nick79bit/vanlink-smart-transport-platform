"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Notifications from "@/components/Notifications";
import { useApp } from "@/context/AppContext";
import {
  Play, Pause, RotateCcw, FastForward, Edit2,
  Trash2, UserPlus, Save, LayoutDashboard, Sliders,
  Users, BarChart3, AlertCircle, CheckCircle2, ChevronRight,
  MapPin, Landmark, CreditCard, Bell
} from "lucide-react";
import confetti from "canvas-confetti";

interface LandmarkRenameFormProps {
  stop: { id?: string; name: string };
  onUpdate: (id: string, updates: Partial<{ id?: string; name: string }>) => void;
}

function LandmarkRenameForm({ stop, onUpdate }: LandmarkRenameFormProps) {
  const [name, setName] = useState(stop.name);
  const [isEditing, setIsEditing] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && name !== stop.name && stop.id) {
      onUpdate(stop.id, { name: name.trim() });
      setIsEditing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 pt-1 w-full">
      {isEditing ? (
        <div className="flex gap-2 w-full mt-1">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-grow rounded-xl border border-[#4F200D]/10 p-2 text-xs font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
            required
            autoFocus
          />
          <button
            type="submit"
            className="rounded-xl bg-[#4F200D] hover:bg-[#FF8400] text-white px-3 py-2 text-3xs font-black uppercase tracking-wider transition-colors cursor-pointer"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => { setName(stop.name); setIsEditing(false); }}
            className="rounded-xl bg-white border border-[#4F200D]/10 text-[#4F200D] px-3 py-2 text-3xs font-black uppercase tracking-wider hover:bg-[#4F200D]/5 transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>
      ) : (
        <div className="flex items-center justify-between mt-1">
          <span className="text-base font-black text-[#4F200D] truncate max-w-[180px]">{stop.name}</span>
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-1 text-[#FF8400] hover:text-[#4F200D] text-3xs font-black uppercase tracking-wider transition-colors cursor-pointer"
          >
            <Edit2 className="h-3 w-3" />
            Rename
          </button>
        </div>
      )}
    </form>
  );
}

export default function AdminPanel() {
  const {
    cmsContent,
    updateCMSContent,
    students,
    addStudent,
    deleteStudent,
    updateStudent,
    simulationState,
    startSimulation,
    pauseSimulation,
    resetSimulation,
    stepSimulation,
    currentStep,
    vanProgress,
    vanSpeed,
    etaMinutes,
    activeStopName,
    triggerNotification,
    stops,
    updateStop,
    sendPaymentReminder,
  } = useApp();

  // Active Admin Sub-tab: 'dashboard' | 'cms' | 'roster' | 'landmarks'
  const [activeTab, setActiveTab] = useState<"dashboard" | "cms" | "roster" | "landmarks">("dashboard");

  // Roster addition form local state
  const [newStudentName, setNewStudentName] = useState("");
  const [newStudentParent, setNewStudentParent] = useState("");
  const [newStudentPhone, setNewStudentPhone] = useState("");
  const [newStudentStop, setNewStudentStop] = useState("Rosewood Gardens");
  const [newStudentStopProgress, setNewStudentStopProgress] = useState(35);
  const [newStudentAddress, setNewStudentAddress] = useState("");
  const [newStudentDestination, setNewStudentDestination] = useState("");

  // CMS editor local state (populated with context values on tab change)
  const [cmsHeroTitle, setCmsHeroTitle] = useState(cmsContent.heroTitle);
  const [cmsHeroSub, setCmsHeroSub] = useState(cmsContent.heroSubtitle);
  const [cmsStatsTrips, setCmsStatsTrips] = useState(cmsContent.statsTrips);
  const [cmsStatsOnTime, setCmsStatsOnTime] = useState(cmsContent.statsOnTime);
  const [cmsStatsSafety, setCmsStatsSafety] = useState(cmsContent.statsSafety);

  const handleCMSReset = () => {
    setCmsHeroTitle(cmsContent.heroTitle);
    setCmsHeroSub(cmsContent.heroSubtitle);
    setCmsStatsTrips(cmsContent.statsTrips);
    setCmsStatsOnTime(cmsContent.statsOnTime);
    setCmsStatsSafety(cmsContent.statsSafety);
  };

  const handleSaveCMS = (e: React.FormEvent) => {
    e.preventDefault();
    updateCMSContent({
      heroTitle: cmsHeroTitle,
      heroSubtitle: cmsHeroSub,
      statsTrips: cmsStatsTrips,
      statsOnTime: cmsStatsOnTime,
      statsSafety: cmsStatsSafety,
    });

    // Play celebratory confetti because standard AI premium projects wow users!
    confetti({
      particleCount: 80,
      spread: 60,
      colors: ["#FF8400", "#FFD93D", "#4F200D"],
      origin: { y: 0.6 }
    });

    triggerNotification("CMS Saved Successfully", "Landing page headings and statistics updated in localStorage.", "success");
  };

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName || !newStudentParent || !newStudentPhone) {
      triggerNotification("Roster Error", "Please fill in all student information fields.", "warning");
      return;
    }

    addStudent({
      name: newStudentName,
      avatar: Math.random() > 0.5 ? "👦" : "👧",
      parentName: newStudentParent,
      parentPhone: newStudentPhone,
      stopName: newStudentStop,
      stopProgress: Number(newStudentStopProgress),
      age: 9,
      grade: "4th Grade",
      pickupAddress: newStudentAddress || "404 Rosewood Court, West Hill",
      destinationSchool: newStudentDestination || "Horizon Tech Primary Academy",
      monthlyFee: 120,
    });

    // Reset fields
    setNewStudentName("");
    setNewStudentParent("");
    setNewStudentPhone("");
    setNewStudentAddress("");
    setNewStudentDestination("");

    triggerNotification("Student Added", `${newStudentName} registered onto the transit manifest.`, "success");
  };

  const handleBroadcastAlert = () => {
    triggerNotification("Global Dispatch", "Weather alert: light fog on central highway. Drivers instructed to reduce speeds.", "warning");
  };

  // Helper to get stop progress depending on stop names
  const handleStopChange = (stopName: string) => {
    setNewStudentStop(stopName);
    const matchedStop = stops.find((s) => s.name === stopName);
    if (matchedStop) {
      setNewStudentStopProgress(matchedStop.progress);
    }
  };

  // Self-healing dropdown selection effect
  React.useEffect(() => {
    const activeStops = stops.filter((s) => s.type === "stop");
    if (activeStops.length > 0) {
      if (!activeStops.some((s) => s.name === newStudentStop)) {
        setNewStudentStop(activeStops[0].name);
        setNewStudentStopProgress(activeStops[0].progress);
      }
    }
  }, [stops, newStudentStop]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F6F1E9] overflow-x-hidden selection:bg-[#FF8400] selection:text-white">
      <Navbar />

      {/* Main Panel Content */}
      <main className="flex-grow mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10">

        {/* Page title */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#4F200D]/10">
          <div className="flex flex-col gap-1">
            <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
              Operations Center
            </span>
            <h1 className="text-3xl font-black text-[#4F200D] tracking-tight">
              VanLink Dispatch Command & Content Dashboard
            </h1>
            <p className="text-sm text-[#4F200D]/60">
              Manage live GPS vehicle telemetry simulation, dynamic parent manifests, and website CMS copy.
            </p>
          </div>

          {/* Dispatch Quick Actions */}
          <button
            onClick={handleBroadcastAlert}
            className="flex items-center justify-center gap-2 rounded-xl bg-amber-600 hover:bg-amber-700 px-5 py-3 text-xs font-black tracking-wider text-white shadow-md transition-all duration-300"
          >
            <AlertCircle className="h-4 w-4" />
            Broadcast Alert to Cab
          </button>
        </div>

        {/* Outer Command layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-10">

          {/* Left Sidebar Menu Tab Buttons */}
          <div className="flex flex-col gap-2 bg-white/60 border border-[#4F200D]/10 rounded-2xl p-4 shadow-sm h-fit">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-black tracking-wide transition-all duration-300 ${activeTab === "dashboard"
                  ? "bg-[#4F200D] text-[#F6F1E9] shadow-md shadow-[#4F200D]/20"
                  : "text-[#4F200D]/80 hover:bg-[#4F200D]/5"
                }`}
            >
              <LayoutDashboard className="h-4 w-4" />
              Logistics & Simulation
            </button>

            <button
              onClick={() => setActiveTab("cms")}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-black tracking-wide transition-all duration-300 ${activeTab === "cms"
                  ? "bg-[#4F200D] text-[#F6F1E9] shadow-md shadow-[#4F200D]/20"
                  : "text-[#4F200D]/80 hover:bg-[#4F200D]/5"
                }`}
            >
              <Sliders className="h-4 w-4" />
              Dynamic CMS Settings
            </button>

            <button
              onClick={() => setActiveTab("roster")}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-black tracking-wide transition-all duration-300 ${activeTab === "roster"
                  ? "bg-[#4F200D] text-[#F6F1E9] shadow-md shadow-[#4F200D]/20"
                  : "text-[#4F200D]/80 hover:bg-[#4F200D]/5"
                }`}
            >
              <Users className="h-4 w-4" />
              Student Manifest Editor
            </button>

            <button
              onClick={() => setActiveTab("landmarks")}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-black tracking-wide transition-all duration-300 ${activeTab === "landmarks"
                  ? "bg-[#4F200D] text-[#F6F1E9] shadow-md shadow-[#4F200D]/20"
                  : "text-[#4F200D]/80 hover:bg-[#4F200D]/5"
                }`}
            >
              <MapPin className="h-4 w-4" />
              Landmarks & Geofences
            </button>

            {/* Quick Summary Telemetry Widget */}
            <div className="border-t border-[#4F200D]/5 mt-4 pt-4 flex flex-col gap-2">
              <span className="text-3xs font-extrabold tracking-widest text-[#4F200D]/40 uppercase px-2">
                Simulated Link
              </span>
              <div className="flex items-center justify-between px-2 text-xs">
                <span className="font-bold text-[#4F200D]/60">GPS Sensor:</span>
                <span className="font-extrabold text-emerald-600">CONNECTED</span>
              </div>
              <div className="flex items-center justify-between px-2 text-xs">
                <span className="font-bold text-[#4F200D]/60">RFID Link:</span>
                <span className="font-extrabold text-emerald-600">ONLINE</span>
              </div>
              <div className="flex items-center justify-between px-2 text-xs">
                <span className="font-bold text-[#4F200D]/60">Route Progress:</span>
                <span className="font-extrabold text-[#FF8400]">{vanProgress}%</span>
              </div>
            </div>
          </div>

          {/* Right Main Content Tab views */}
          <div className="lg:col-span-3">

            {/* SUB-TAB 1: LOGISTICS SIMULATOR AND TELEMETRY */}
            {activeTab === "dashboard" && (
              <div className="flex flex-col gap-8">

                {/* Simulation command deck card */}
                <div className="bg-white border border-[#4F200D]/10 rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col gap-6">
                  <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#FFD93D]/10 blur-3xl pointer-events-none" />

                  <div className="flex flex-col gap-1 z-10">
                    <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
                      Simulator Deck
                    </span>
                    <h3 className="text-xl font-black text-[#4F200D] tracking-tight">
                      Next-Generation Transit Driver Simulator
                    </h3>
                    <p className="text-sm text-[#4F200D]/60">
                      Take manual command of the school van transit session. Starting the session feeds live telemetry coordinates to the parent interfaces and triggers system alerts sequentially.
                    </p>
                  </div>

                  {/* Telemetry quick indicators */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 z-10">
                    <div className="bg-[#F6F1E9]/50 border border-[#4F200D]/5 rounded-xl p-3 flex flex-col text-center">
                      <span className="text-3xs font-extrabold text-[#4F200D]/50 uppercase tracking-widest">
                        Trip Progress
                      </span>
                      <span className="text-xl font-black text-[#4F200D] mt-1">
                        {vanProgress}%
                      </span>
                    </div>

                    <div className="bg-[#F6F1E9]/50 border border-[#4F200D]/5 rounded-xl p-3 flex flex-col text-center">
                      <span className="text-3xs font-extrabold text-[#4F200D]/50 uppercase tracking-widest">
                        Traveling Speed
                      </span>
                      <span className="text-xl font-black text-[#4F200D] mt-1">
                        {vanSpeed} km/h
                      </span>
                    </div>

                    <div className="bg-[#F6F1E9]/50 border border-[#4F200D]/5 rounded-xl p-3 flex flex-col text-center">
                      <span className="text-3xs font-extrabold text-[#4F200D]/50 uppercase tracking-widest">
                        ETA Countdown
                      </span>
                      <span className="text-xl font-black text-[#4F200D] mt-1">
                        {etaMinutes} min
                      </span>
                    </div>

                    <div className="bg-[#F6F1E9]/50 border border-[#4F200D]/5 rounded-xl p-3 flex flex-col text-center truncate">
                      <span className="text-3xs font-extrabold text-[#4F200D]/50 uppercase tracking-widest truncate">
                        Active Landmark
                      </span>
                      <span className="text-sm font-black text-[#4F200D] mt-2 truncate">
                        {activeStopName}
                      </span>
                    </div>
                  </div>

                  {/* Dispatch simulation button controls */}
                  <div className="flex flex-wrap items-center gap-4 bg-[#F6F1E9] p-4 rounded-xl border border-[#4F200D]/5 z-10">
                    <button
                      onClick={startSimulation}
                      disabled={simulationState === "running"}
                      className="flex items-center gap-2 rounded-xl bg-[#4F200D] hover:bg-[#FF8400] text-white disabled:opacity-50 px-5 py-3 text-xs font-black tracking-wider transition-all duration-300"
                    >
                      <Play className="h-4 w-4" />
                      Start Simulation
                    </button>

                    <button
                      onClick={pauseSimulation}
                      disabled={simulationState !== "running"}
                      className="flex items-center gap-2 rounded-xl bg-white border border-[#4F200D]/10 text-[#4F200D] disabled:opacity-50 px-5 py-3 text-xs font-black tracking-wider hover:border-[#FF8400]/40 transition-all duration-300"
                    >
                      <Pause className="h-4 w-4" />
                      Pause Simulation
                    </button>

                    <button
                      onClick={stepSimulation}
                      disabled={simulationState === "completed"}
                      className="flex items-center gap-2 rounded-xl bg-white border border-[#4F200D]/10 text-[#4F200D] disabled:opacity-50 px-5 py-3 text-xs font-black tracking-wider hover:border-[#FF8400]/40 transition-all duration-300"
                    >
                      <FastForward className="h-4 w-4" />
                      Jump Milestone
                    </button>

                    <button
                      onClick={resetSimulation}
                      className="flex items-center gap-2 rounded-xl bg-white border border-red-200 text-red-700 px-5 py-3 text-xs font-black tracking-wider hover:bg-red-50 transition-all duration-300 ml-auto"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Reset Session
                    </button>
                  </div>
                </div>

                {/* Logistics analytics dashboard statistics local HTML vector graphs */}
                <div className="bg-white border border-[#4F200D]/10 rounded-2xl p-6 shadow-xl relative overflow-hidden flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-1">
                      <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
                        Diagnostics Panel
                      </span>
                      <h3 className="text-xl font-black text-[#4F200D] tracking-tight">
                        Simulated Telemetry Analytics
                      </h3>
                    </div>
                    <BarChart3 className="h-5 w-5 text-[#4F200D]/40" />
                  </div>

                  {/* Stylized local HTML graph of vehicle speed fluctuations and fuel logistics */}
                  <div className="flex flex-col gap-4 border border-[#4F200D]/5 rounded-xl p-4 bg-[#F6F1E9]/20">
                    <span className="text-2xs font-black text-[#4F200D]/40 uppercase tracking-widest">
                      Fuel Efficiency Waveforms & Diagnostic OBD-II Readings
                    </span>

                    {/* Visual bar graph using standard div tags */}
                    <div className="flex items-end justify-between h-32 pt-6 px-4 border-b border-[#4F200D]/15 select-none">
                      <div className="flex flex-col items-center gap-2 w-8 group">
                        <div className="w-full bg-[#FF8400]/40 group-hover:bg-[#FF8400] h-16 rounded-t-lg transition-all duration-300" />
                        <span className="text-4xs font-bold text-[#4F200D]/50">Mon</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 w-8 group">
                        <div className="w-full bg-[#FF8400]/50 group-hover:bg-[#FF8400] h-20 rounded-t-lg transition-all duration-300" />
                        <span className="text-4xs font-bold text-[#4F200D]/50">Tue</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 w-8 group">
                        <div className="w-full bg-[#FF8400]/30 group-hover:bg-[#FF8400] h-12 rounded-t-lg transition-all duration-300" />
                        <span className="text-4xs font-bold text-[#4F200D]/50">Wed</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 w-8 group">
                        <div className="w-full bg-[#FFD93D] group-hover:bg-[#FF8400] h-28 rounded-t-lg transition-all duration-300" />
                        <span className="text-4xs font-bold text-[#4F200D]/50">Thu</span>
                      </div>
                      <div className="flex flex-col items-center gap-2 w-8 group">
                        <div className="w-full bg-[#FF8400] h-24 rounded-t-lg transition-all duration-300" />
                        <span className="text-4xs font-bold text-[#4F200D]/50">Fri</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-2">
                      <div className="flex flex-col">
                        <span className="text-4xs font-extrabold text-[#4F200D]/40 uppercase">Fuel Economy</span>
                        <span className="text-xs font-black text-[#4F200D]">14.8 km/L (OBD-II Verified)</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-4xs font-extrabold text-[#4F200D]/40 uppercase">Safety Rating</span>
                        <span className="text-xs font-black text-emerald-600">Grade AAA+ (Perfect Brake Score)</span>
                      </div>
                      <div className="flex flex-col col-span-2 md:col-span-1">
                        <span className="text-4xs font-extrabold text-[#4F200D]/40 uppercase">Total Stops Done</span>
                        <span className="text-xs font-black text-[#4F200D]">3 Pickups Optimized</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* SUB-TAB 2: DYNAMIC CMS WEBSITE EDITOR */}
            {activeTab === "cms" && (
              <form onSubmit={handleSaveCMS} className="bg-white border border-[#4F200D]/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-[#4F200D]/5 pb-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
                      CMS Panel
                    </span>
                    <h3 className="text-xl font-black text-[#4F200D] tracking-tight">
                      Dynamic Content Management Engine
                    </h3>
                  </div>
                  <Sliders className="h-5 w-5 text-[#4F200D]/40" />
                </div>

                {/* Form fields for hero title and subtitles */}
                <div className="grid grid-cols-1 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                      Landing Page Hero Title
                    </label>
                    <input
                      type="text"
                      value={cmsHeroTitle}
                      onChange={(e) => setCmsHeroTitle(e.target.value)}
                      className="w-full rounded-xl border border-[#4F200D]/10 p-4 text-sm font-extrabold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400] transition-colors"
                      placeholder="Enter Hero Heading Title..."
                      required
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                      Landing Page Hero Subtitle Description
                    </label>
                    <textarea
                      value={cmsHeroSub}
                      onChange={(e) => setCmsHeroSub(e.target.value)}
                      rows={3}
                      className="w-full rounded-xl border border-[#4F200D]/10 p-4 text-sm font-medium text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400] transition-colors resize-none leading-relaxed"
                      placeholder="Enter descriptive copy text..."
                      required
                    />
                  </div>

                  {/* Form fields for statistical statistics overrides */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        Trips Counter Override
                      </label>
                      <input
                        type="text"
                        value={cmsStatsTrips}
                        onChange={(e) => setCmsStatsTrips(e.target.value)}
                        className="w-full rounded-xl border border-[#4F200D]/10 p-3 text-sm font-extrabold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                        placeholder="e.g. 18,400+"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        On-time Arrival Override
                      </label>
                      <input
                        type="text"
                        value={cmsStatsOnTime}
                        onChange={(e) => setCmsStatsOnTime(e.target.value)}
                        className="w-full rounded-xl border border-[#4F200D]/10 p-3 text-sm font-extrabold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                        placeholder="e.g. 99.2%"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        Safety Score Override
                      </label>
                      <input
                        type="text"
                        value={cmsStatsSafety}
                        onChange={(e) => setCmsStatsSafety(e.target.value)}
                        className="w-full rounded-xl border border-[#4F200D]/10 p-3 text-sm font-extrabold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                        placeholder="e.g. 100%"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* CMS actions buttons */}
                <div className="flex items-center gap-4 mt-4 pt-4 border-t border-[#4F200D]/5">
                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#4F200D] hover:bg-[#FF8400] text-white px-6 py-3.5 text-xs font-black tracking-wider shadow-md hover:scale-[1.02] duration-300 cursor-pointer"
                  >
                    <Save className="h-4 w-4" />
                    Save CMS Override Settings
                  </button>

                  <button
                    type="button"
                    onClick={handleCMSReset}
                    className="flex items-center justify-center gap-2 rounded-xl bg-white border border-[#4F200D]/15 text-[#4F200D] px-6 py-3.5 text-xs font-black tracking-wider hover:border-[#FF8400]/40 transition-all duration-300"
                  >
                    Reset Form
                  </button>
                </div>
              </form>
            )}

            {/* SUB-TAB 3: STUDENT MANIFEST ADDITION & LIVE ROSTER */}
            {activeTab === "roster" && (
              <div className="flex flex-col gap-8">

                {/* 1. Add Student Form */}
                <form onSubmit={handleAddStudent} className="bg-white border border-[#4F200D]/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-[#4F200D]/5 pb-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
                        Registrar Intake
                      </span>
                      <h3 className="text-xl font-black text-[#4F200D] tracking-tight">
                        Register Student Onto Manifest
                      </h3>
                    </div>
                    <UserPlus className="h-5 w-5 text-[#4F200D]/40" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        Child's Full Name
                      </label>
                      <input
                        type="text"
                        value={newStudentName}
                        onChange={(e) => setNewStudentName(e.target.value)}
                        className="w-full rounded-xl border border-[#4F200D]/10 p-3 text-sm font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                        placeholder="e.g. Liam Sterling"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        Parent Full Name
                      </label>
                      <input
                        type="text"
                        value={newStudentParent}
                        onChange={(e) => setNewStudentParent(e.target.value)}
                        className="w-full rounded-xl border border-[#4F200D]/10 p-3 text-sm font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                        placeholder="e.g. Sarah Sterling"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        Parent Emergency Phone
                      </label>
                      <input
                        type="tel"
                        value={newStudentPhone}
                        onChange={(e) => setNewStudentPhone(e.target.value)}
                        className="w-full rounded-xl border border-[#4F200D]/10 p-3 text-sm font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                        placeholder="e.g. +1 (555) 012-3456"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        Pickup Address (Geocoded Stop Point)
                      </label>
                      <input
                        type="text"
                        value={newStudentAddress}
                        onChange={(e) => setNewStudentAddress(e.target.value)}
                        className="w-full rounded-xl border border-[#4F200D]/10 p-3 text-sm font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                        placeholder="e.g. 404 Rosewood Court, West Hill"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        Destination School Campus
                      </label>
                      <input
                        type="text"
                        value={newStudentDestination}
                        onChange={(e) => setNewStudentDestination(e.target.value)}
                        className="w-full rounded-xl border border-[#4F200D]/10 p-3 text-sm font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                        placeholder="e.g. Horizon Tech Primary Academy"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        Assigned Bus Stop Landmark
                      </label>
                      <select
                        value={newStudentStop}
                        onChange={(e) => handleStopChange(e.target.value)}
                        className="w-full rounded-xl border border-[#4F200D]/10 p-3 text-sm font-extrabold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                      >
                        {stops
                          .filter((s) => s.type === "stop")
                          .map((stop, sIdx) => (
                            <option key={stop.id || stop.name} value={stop.name}>
                              {stop.name} (Stop {sIdx + 1})
                            </option>
                          ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        GPS Progress Vector Mapping
                      </label>
                      <input
                        type="text"
                        value={`${newStudentStopProgress}% along route path`}
                        disabled
                        className="w-full rounded-xl border border-[#4F200D]/5 p-3 text-sm font-bold text-[#4F200D]/40 bg-[#4F200D]/5"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#4F200D] hover:bg-[#FF8400] text-white px-6 py-3.5 text-xs font-black tracking-wider shadow-md hover:scale-[1.02] transition-all duration-300 cursor-pointer w-fit"
                  >
                    <UserPlus className="h-4 w-4" />
                    Register onto Manifest
                  </button>
                </form>

                {/* 2. Roster Manifest details list */}
                <div className="bg-white border border-[#4F200D]/10 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
                  <div className="flex flex-col gap-1 border-b border-[#4F200D]/5 pb-4">
                    <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
                      Current Manifest
                    </span>
                    <h3 className="text-xl font-black text-[#4F200D] tracking-tight">
                      Authorized Transit Manifest
                    </h3>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs font-medium text-[#4F200D] border-collapse min-w-[500px]">
                      <thead>
                        <tr className="border-b border-[#4F200D]/10 text-[#4F200D]/50 font-black tracking-widest uppercase">
                          <th className="py-3 px-2">Student</th>
                          <th className="py-3 px-2">Stop Landmark</th>
                          <th className="py-3 px-2">Address & Destination</th>
                          <th className="py-3 px-2">Parent Details</th>
                          <th className="py-3 px-2">Payment Dues</th>
                          <th className="py-3 px-2">RFID Log State</th>
                          <th className="py-3 px-2 text-right">Delete</th>
                        </tr>
                      </thead>
                      <tbody>
                        {students.map((student) => (
                          <tr key={student.id} className="border-b border-[#4F200D]/5 hover:bg-[#F6F1E9]/20 transition-colors">
                            <td className="py-4 px-2 flex items-center gap-3">
                              <span className="text-lg bg-[#F6F1E9] p-1 rounded">{student.avatar}</span>
                              <span className="font-extrabold">{student.name}</span>
                            </td>
                            <td className="py-4 px-2 font-bold">{student.stopName}</td>
                            <td className="py-4 px-2">
                              <div className="flex flex-col">
                                <span className="font-extrabold">{student.pickupAddress}</span>
                                <span className="text-3xs text-[#4F200D]/60 font-semibold">🏫 {student.destinationSchool}</span>
                              </div>
                            </td>
                            <td className="py-4 px-2">
                              <div className="flex flex-col">
                                <span className="font-bold">{student.parentName}</span>
                                <span className="text-3xs text-[#4F200D]/60">{student.parentPhone}</span>
                              </div>
                            </td>
                            <td className="py-4 px-2">
                              <div className="flex items-center gap-2">
                                <span className={`inline-flex px-2 py-0.5 rounded text-4xs font-black uppercase border ${student.paymentStatus === "paid"
                                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                                    : student.paymentStatus === "overdue"
                                      ? "bg-red-50 text-red-800 border-red-200"
                                      : "bg-amber-50 text-amber-800 border-amber-200"
                                  }`}>
                                  {student.paymentStatus}
                                </span>
                                {student.paymentStatus !== "paid" && (
                                  <button
                                    onClick={() => sendPaymentReminder(student.id)}
                                    disabled={student.paymentReminderSent}
                                    className={`p-1.5 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${student.paymentReminderSent
                                        ? "bg-slate-100 text-slate-400 border-slate-200"
                                        : "bg-[#FF8400]/10 hover:bg-[#FF8400] text-[#FF8400] hover:text-white border-[#FF8400]/25 shadow-sm active:scale-95"
                                      }`}
                                    title={student.paymentReminderSent ? "Payment warning notification broadcasted" : "Send payment warning notice to parent"}
                                  >
                                    <Bell className="h-3 w-3" />
                                  </button>
                                )}
                              </div>
                            </td>
                            <td className="py-4 px-2">
                              <span className={`inline-flex px-2.5 py-1 rounded text-4xs font-black tracking-wider uppercase border ${student.boardingStatus === "arrived"
                                  ? "bg-blue-50 text-blue-800 border-blue-200"
                                  : student.boardingStatus === "boarded"
                                    ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                                    : student.boardingStatus === "absent"
                                      ? "bg-slate-100 text-slate-700 border-slate-300"
                                      : "bg-amber-50 text-amber-800 border-amber-200"
                                }`}>
                                {student.boardingStatus}
                              </span>
                            </td>
                            <td className="py-4 px-2 text-right">
                              <button
                                onClick={() => deleteStudent(student.id)}
                                className="text-red-500 hover:text-red-700 p-1 bg-red-50 hover:bg-red-100 rounded-lg transition-colors cursor-pointer"
                                title="Remove student from roster"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

              </div>
            )}

            {activeTab === "landmarks" && (
              <div className="flex flex-col gap-8 animate-fadeIn">
                <div className="bg-white border border-[#4F200D]/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
                  <div className="flex items-center justify-between border-b border-[#4F200D]/5 pb-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
                        Logistics Nodes
                      </span>
                      <h3 className="text-xl font-black text-[#4F200D] tracking-tight">
                        Active Bus Stops & Geofencing Zones
                      </h3>
                      <p className="text-sm text-[#4F200D]/60">
                        Manage geographic transit landmark stop locations. Renaming stops instantly triggers map updates and updates the matching assignments inside student rosters in real-time.
                      </p>
                    </div>
                    <Landmark className="h-6 w-6 text-[#FF8400]" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {stops.map((stop) => {
                      const isEditable = !!stop.id;
                      const icon = stop.type === "depot" ? "🏢" : stop.type === "school" ? "🏫" : "🏠";
                      const typeLabel = stop.type === "depot" ? "Depot Terminal" : stop.type === "school" ? "School Campus" : "Transit Stop";

                      return (
                        <div key={stop.id || stop.name} className="flex flex-col justify-between p-5 border border-[#4F200D]/10 rounded-2xl bg-white shadow-sm hover:shadow-md transition-all duration-300">
                          <div className="flex items-start gap-4">
                            <span className="text-3xl bg-[#F6F1E9] p-3 rounded-2xl border border-[#4F200D]/5">{icon}</span>
                            <div className="flex flex-col gap-1 w-full">
                              <div className="flex items-center justify-between">
                                <span className="text-4xs font-black uppercase tracking-wider text-[#FF8400] bg-[#FF8400]/10 px-2 py-0.5 rounded">
                                  {typeLabel}
                                </span>
                                <span className="text-4xs font-black uppercase text-[#4F200D]/40">
                                  GPS: {stop.x}X, {stop.y}Y
                                </span>
                              </div>

                              {isEditable ? (
                                <LandmarkRenameForm stop={stop} onUpdate={updateStop} />
                              ) : (
                                <div className="flex flex-col gap-1 pt-1">
                                  <span className="text-base font-black text-[#4F200D]">{stop.name}</span>
                                  <span className="text-3xs text-[#4F200D]/45 font-bold">Unmodifiable System Anchor Node</span>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="mt-4 pt-4 border-t border-[#4F200D]/5 flex items-center justify-between text-3xs font-extrabold text-[#4F200D]/50 uppercase tracking-wider">
                            <span>Route Progress Vector: <strong className="text-[#FF8400]">{stop.progress}%</strong></span>
                            <span>Geofencing: <strong className={stop.type === "stop" ? "text-emerald-600" : "text-[#4F200D]/40"}>{stop.type === "stop" ? "Active (45m Radius)" : "Bypassed"}</strong></span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

      </main>

      <Footer />

      {/* Floating System Notifications */}
      <Notifications />
    </div>
  );
}
