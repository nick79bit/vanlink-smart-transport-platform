"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { UserCheck, UserX, AlertTriangle, ShieldCheck, Mail, Phone, CalendarRange } from "lucide-react";

export default function ActiveTrips() {
  const { students, updateStudent, triggerNotification } = useApp();

  const handleAbsenceToggle = (id: string, currentAbsence: boolean) => {
    const student = students.find((s) => s.id === id);
    if (!student) return;

    const newAbsence = !currentAbsence;
    
    // Update student absence state
    updateStudent(id, {
      isAbsent: newAbsence,
      boardingStatus: newAbsence ? "absent" : "pending",
    });

    triggerNotification(
      newAbsence ? "Absence Reported" : "Absence Cancelled",
      `${student.name} marked ${newAbsence ? "ABSENT" : "PRESENT"} for today. Route optimized.`,
      newAbsence ? "warning" : "success"
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full z-10 relative">
      {/* 1. Student Attendance Roster (Left & Mid Columns) */}
      <div className="lg:col-span-2 flex flex-col gap-6 bg-white border border-[#4F200D]/10 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="flex flex-col gap-1">
          <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
            Active Roster
          </span>
          <h3 className="text-xl font-black text-[#4F200D] tracking-tight">
            Parent Attendance Portal & Roster Status
          </h3>
          <p className="text-sm text-[#4F200D]/60">
            Real-time boarding records and automated RFID attendance verification. Manage student presence details below.
          </p>
        </div>

        <div className="flex flex-col gap-4 mt-2">
          {students.map((student) => {
            // Boarding Status Badge rendering helper
            let statusText = "Pending Pickup";
            let statusClass = "bg-amber-50 text-amber-800 border-amber-200";
            let StatusIcon = AlertTriangle;

            if (student.boardingStatus === "boarded") {
              statusText = "Boarded";
              statusClass = "bg-emerald-50 text-emerald-800 border-emerald-200";
              StatusIcon = UserCheck;
            } else if (student.boardingStatus === "arrived") {
              statusText = "Arrived at School";
              statusClass = "bg-blue-50 text-blue-800 border-blue-200";
              StatusIcon = ShieldCheck;
            } else if (student.boardingStatus === "absent") {
              statusText = "Absent / Excused";
              statusClass = "bg-slate-100 text-slate-700 border-slate-300";
              StatusIcon = UserX;
            }

            return (
              <div 
                key={student.id} 
                className={`flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-xl border transition-all duration-300 ${
                  student.isAbsent 
                    ? "bg-[#F6F1E9]/30 border-[#4F200D]/5 opacity-70" 
                    : "bg-white border-[#4F200D]/10 hover:shadow-md hover:border-[#FF8400]/20"
                }`}
              >
                {/* Student Avatar & Basic Info */}
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F6F1E9] text-2xl shadow-inner border border-[#4F200D]/5">
                    {student.avatar}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-extrabold text-[#4F200D]">{student.name}</span>
                    <span className="text-2xs text-[#4F200D]/60 font-semibold tracking-wide">
                      Route: {student.stopName}
                    </span>
                    <span className="text-3xs text-[#4F200D]/40 font-bold">
                      Parent: {student.parentName}
                    </span>
                  </div>
                </div>

                {/* Tracking logs */}
                <div className="flex items-center gap-4">
                  <div className={`flex items-center gap-2 border px-3 py-1.5 rounded-lg text-xs font-bold ${statusClass}`}>
                    <StatusIcon className="h-4 w-4" />
                    <span>{statusText}</span>
                  </div>
                  
                  {student.boardingTime && (
                    <span className="text-3xs font-extrabold text-emerald-600 uppercase bg-emerald-50 px-2 py-1 rounded">
                      Logged {student.boardingTime}
                    </span>
                  )}
                </div>

                {/* Toggle Actions */}
                <div className="flex items-center gap-3 border-t md:border-t-0 pt-3 md:pt-0 border-[#4F200D]/5">
                  <button
                    onClick={() => handleAbsenceToggle(student.id, student.isAbsent)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      student.isAbsent ? "bg-red-500" : "bg-[#4F200D]/20"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        student.isAbsent ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                  <span className="text-xs font-bold text-[#4F200D] select-none">
                    {student.isAbsent ? "Reported Absent" : "Present for Trip"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Driver Profile & Logistics Center (Right Column) */}
      <div className="flex flex-col gap-6 bg-[#4F200D] text-[#F6F1E9] border border-[#FF8400]/20 rounded-2xl p-6 shadow-xl relative overflow-hidden">
        {/* Background design glow */}
        <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[#FF8400]/25 blur-3xl pointer-events-none" />

        <div className="flex flex-col gap-1 z-10">
          <span className="text-2xs font-extrabold tracking-widest text-[#FFD93D] uppercase">
            Active Staff
          </span>
          <h3 className="text-xl font-black text-white tracking-tight">
            Driver & Van Details
          </h3>
          <p className="text-xs text-[#F6F1E9]/70 leading-relaxed">
            All VanLink operations are monitored via authorized personnel. Direct contact and safety ratings.
          </p>
        </div>

        {/* Profile Card details */}
        <div className="flex flex-col items-center text-center gap-3 bg-white/5 border border-white/10 rounded-xl p-5 mt-2 z-10">
          <div className="relative">
            <div className="h-20 w-20 rounded-full bg-[#FF8400] text-3xl flex items-center justify-center border-4 border-[#FFD93D] shadow-lg">
              👨‍✈️
            </div>
            <div className="absolute -bottom-1 -right-1 bg-emerald-500 h-6 w-6 rounded-full border-4 border-[#4F200D] flex items-center justify-center">
              <div className="h-2 w-2 rounded-full bg-white animate-ping" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-base text-white">Captain Marcus Thorne</span>
            <span className="text-2xs font-semibold text-[#FFD93D]/80 tracking-wide uppercase">
              Lead Route Captain • 6 Yrs Exp
            </span>
          </div>
          
          <div className="flex items-center gap-2 mt-1">
            <div className="flex text-amber-400 text-sm">★★★★★</div>
            <span className="text-2xs font-bold text-white/80">4.95 Rating</span>
          </div>
        </div>

        {/* Fleet & Safe checks */}
        <div className="flex flex-col gap-3 text-xs bg-white/5 border border-white/10 rounded-xl p-5 z-10">
          <div className="flex items-center justify-between pb-2 border-b border-white/5">
            <span className="text-white/50 font-bold">Assigned Van:</span>
            <span className="font-extrabold text-white">Van-304 (V8 Turbo Cargo)</span>
          </div>
          <div className="flex items-center justify-between pb-2 border-b border-white/5">
            <span className="text-white/50 font-bold">Safety Checks:</span>
            <span className="font-extrabold text-[#22c55e]">RFID & OBD-II PASS</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/50 font-bold">Parent Hotline:</span>
            <span className="font-extrabold text-[#FFD93D]">+1 (800) 555-0199</span>
          </div>
        </div>

        {/* Hot Actions */}
        <div className="grid grid-cols-2 gap-3 mt-auto z-10">
          <a
            href="tel:+18005550199"
            className="flex items-center justify-center gap-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 py-3 text-xs font-black tracking-wider text-white transition-all duration-300"
          >
            <Phone className="h-4 w-4 text-[#FFD93D]" />
            Call Cab
          </a>
          <a
            href="mailto:driver@vanlink.com"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#FF8400] hover:bg-[#FF8400]/90 py-3 text-xs font-black tracking-wider text-[#F6F1E9] shadow-md shadow-[#FF8400]/20 transition-all duration-300"
          >
            <Mail className="h-4 w-4" />
            Email Staff
          </a>
        </div>
      </div>
    </div>
  );
}
