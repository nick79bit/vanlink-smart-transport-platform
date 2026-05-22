"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Notifications from "@/components/Notifications";
import { Lock, UserCheck, AlertCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const { loginUser, userRole } = useApp();
  
  // Local role switch: 'parent' | 'driver'
  const [selectedRole, setSelectedRole] = useState<"parent" | "driver">("parent");
  const [email, setEmail] = useState("parent@vanlink.com");
  const [password, setPassword] = useState("••••••••");

  const handleRoleSelect = (role: "parent" | "driver") => {
    setSelectedRole(role);
    setEmail(role === "parent" ? "parent@vanlink.com" : "driver@vanlink.com");
    setPassword("••••••••");
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginUser(selectedRole);
    
    // Redirect to correct workspace
    if (selectedRole === "parent") {
      router.push("/parent");
    } else {
      router.push("/admin");
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F6F1E9] overflow-x-hidden selection:bg-[#FF8400] selection:text-white">
      <Navbar />

      {/* Main Login Card container */}
      <main className="flex-grow flex items-center justify-center py-16 px-4 relative z-10">
        
        {/* Background ambient light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-xl h-[450px] radial-glow pointer-events-none opacity-40" />

        <div className="w-full max-w-lg bg-white border border-[#4F200D]/10 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden flex flex-col items-center">
          {/* Logo Brand Header */}
          <div className="relative h-14 w-40 flex items-center justify-center mb-6">
            <Image
              src="/logo.png"
              alt="VanLink Logo"
              width={160}
              height={50}
              priority
              className="object-contain"
            />
          </div>

          <div className="text-center flex flex-col gap-1 mb-8">
            <h2 className="text-2xl font-black text-[#4F200D] tracking-tight">
              VanLink Dispatch & Telemetry Entrance
            </h2>
            <p className="text-xs text-[#4F200D]/50 font-bold tracking-wide uppercase">
              Choose your profile node to establish connection
            </p>
          </div>

          {/* Role selector switches */}
          <div className="grid grid-cols-2 gap-4 w-full mb-8">
            <button
              onClick={() => handleRoleSelect("parent")}
              className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 ${
                selectedRole === "parent"
                  ? "bg-[#4F200D] text-white border-[#4F200D] shadow-lg shadow-[#4F200D]/20 scale-[1.02]"
                  : "bg-[#F6F1E9]/40 text-[#4F200D]/80 border-[#4F200D]/10 hover:border-[#FF8400]/40"
              }`}
            >
              <span className="text-2xl mb-1">👪</span>
              <span className="text-xs font-black tracking-wide">Parent Portal</span>
            </button>

            <button
              onClick={() => handleRoleSelect("driver")}
              className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 ${
                selectedRole === "driver"
                  ? "bg-[#4F200D] text-white border-[#4F200D] shadow-lg shadow-[#4F200D]/20 scale-[1.02]"
                  : "bg-[#F6F1E9]/40 text-[#4F200D]/80 border-[#4F200D]/10 hover:border-[#FF8400]/40"
              }`}
            >
              <span className="text-2xl mb-1">👨‍✈️</span>
              <span className="text-xs font-black tracking-wide">Driver Console</span>
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLoginSubmit} className="w-full flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-2xs font-extrabold text-[#4F200D]/60 uppercase tracking-widest">
                Node ID / Corporate Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-[#4F200D]/15 p-4 text-sm font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400] transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-2xs font-extrabold text-[#4F200D]/60 uppercase tracking-widest">
                Access Token / Passphrase
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-[#4F200D]/15 p-4 text-sm font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400] transition-all"
                required
              />
            </div>

            {/* Quick pre-fill note */}
            <div className="flex items-start gap-2 bg-[#F6F1E9] p-3.5 rounded-xl border border-[#4F200D]/5 text-3xs font-semibold text-[#4F200D]/60 leading-relaxed">
              <AlertCircle className="h-4 w-4 text-[#FF8400] flex-shrink-0 mt-0.5" />
              <span>
                Simulated authentication link. Credentials are pre-configured in local manifest storage. Click sign-in below to bypass instantly.
              </span>
            </div>

            <button
              type="submit"
              className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#4F200D] hover:bg-[#FF8400] py-4 text-xs font-black tracking-widest text-[#F6F1E9] shadow-md transition-all duration-300 cursor-pointer mt-2"
            >
              <Lock className="h-4 w-4" />
              AUTHENTICATE NODE
            </button>
          </form>

        </div>
      </main>

      <Footer />
      <Notifications />
    </div>
  );
}
