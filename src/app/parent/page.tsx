"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SimulationMap from "@/components/SimulationMap";
import Notifications from "@/components/Notifications";
import { useApp } from "@/context/AppContext";
import { 
  UserCheck, UserX, AlertTriangle, ShieldCheck, 
  MapPin, Landmark, CalendarDays, CreditCard, 
  Receipt, Wallet, Lock, PlusCircle, Sparkles, CheckCircle2 
} from "lucide-react";
import confetti from "canvas-confetti";

export default function ParentDashboard() {
  const {
    students,
    updateStudent,
    triggerNotification,
    simulationState,
    vanProgress,
  } = useApp();

  // Active Sibling tab selector (Pre-populated siblings share Sarah Mercer parent name!)
  const parentSiblings = students.filter((s) => s.parentName === "Sarah Mercer");
  const [activeChildId, setActiveChildId] = useState<string>(
    parentSiblings.length > 0 ? parentSiblings[0].id : ""
  );

  const activeChild = students.find((s) => s.id === activeChildId);

  // Profile forms state (dynamically updated when active child shifts)
  const [editAge, setEditAge] = useState(activeChild?.age || 9);
  const [editGrade, setEditGrade] = useState(activeChild?.grade || "");
  const [editPickup, setEditPickup] = useState(activeChild?.pickupAddress || "");
  const [editDestination, setEditDestination] = useState(activeChild?.destinationSchool || "");

  // Credit Card checkout mockup states
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [cardName, setCardName] = useState("SARAH MERCER");
  const [isPaying, setIsPaying] = useState(false);

  // Sync state when active child switches
  React.useEffect(() => {
    if (activeChild) {
      setEditAge(activeChild.age);
      setEditGrade(activeChild.grade);
      setEditPickup(activeChild.pickupAddress);
      setEditDestination(activeChild.destinationSchool);
    }
  }, [activeChildId, activeChild]);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChildId) return;

    updateStudent(activeChildId, {
      age: Number(editAge),
      grade: editGrade,
      pickupAddress: editPickup,
      destinationSchool: editDestination,
    });

    triggerNotification(
      "Profile Telemetry Updated",
      `Route coordinates and credentials for ${activeChild?.name} updated in dispatch directory.`,
      "success"
    );
  };

  const handleCardNumberChange = (value: string) => {
    // Format card number with spaces every 4 characters
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNumber(parts.join(" "));
    } else {
      setCardNumber(v);
    }
  };

  const handleExpiryChange = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      setCardExpiry(`${v.substring(0, 2)}/${v.substring(2, 4)}`);
    } else {
      setCardExpiry(v);
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChild) return;
    if (cardNumber.length < 15 || cardExpiry.length < 5 || cardCvv.length < 3) {
      triggerNotification("Payment Refused", "Invalid payment token credentials.", "warning");
      return;
    }

    setIsPaying(true);

    // Simulate merchant bank response delay
    setTimeout(() => {
      setIsPaying(false);
      
      // Update Context Student Invoices to PAID
      const updatedInvoices = activeChild.invoices.map((inv) => 
        inv.status === "unpaid" ? { ...inv, status: "paid" as const } : inv
      );

      updateStudent(activeChild.id, {
        paymentStatus: "paid",
        invoices: updatedInvoices,
        paymentReminderSent: false,
      });

      // Clear card fields
      setCardNumber("");
      setCardExpiry("");
      setCardCvv("");

      // Pop local confettis
      confetti({
        particleCount: 100,
        spread: 80,
        colors: ["#FF8400", "#FFD93D", "#4F200D"],
      });

      triggerNotification(
        "Merchant Payment Successful",
        `Receipt generated for ${activeChild.name}. Van Provider funds transfer verified.`,
        "success"
      );
    }, 1500);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F6F1E9] overflow-x-hidden selection:bg-[#FF8400] selection:text-white">
      <Navbar />

      {/* Main Parent Body container */}
      <main className="flex-grow mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10 flex flex-col gap-10">
        
        {/* Title and selector */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-[#4F200D]/10">
          <div className="flex flex-col gap-1">
            <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
              Parent Console
            </span>
            <h1 className="text-3xl font-black text-[#4F200D] tracking-tight">
              Sarah Mercer's Sibling Management Hub
            </h1>
            <p className="text-sm text-[#4F200D]/60">
              Watch real-time vehicle routes, edit child pickup registries, view attendance heatmaps, and settle logistics dues.
            </p>
          </div>

          {/* Sibling Switcher buttons */}
          <div className="flex items-center gap-3 bg-white p-2 rounded-2xl border border-[#4F200D]/5 shadow-sm">
            {parentSiblings.map((sibling) => (
              <button
                key={sibling.id}
                onClick={() => setActiveChildId(sibling.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-black tracking-wide transition-all duration-300 ${
                  activeChildId === sibling.id
                    ? "bg-[#4F200D] text-white shadow-md shadow-[#4F200D]/15"
                    : "text-[#4F200D]/80 hover:bg-[#F6F1E9]"
                }`}
              >
                {sibling.avatar} {sibling.name.split(" ")[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Urgent Payment Reminder Glassmorphic Banner */}
        {activeChild && activeChild.paymentReminderSent && (
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-red-500/10 via-[#FF8400]/10 to-amber-500/10 backdrop-blur-md border border-red-500/20 p-5 shadow-lg flex flex-col md:flex-row items-center justify-between gap-4 animate-pulse">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF8400]/5 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center gap-4 z-10">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/20 text-red-700 animate-bounce">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div className="flex flex-col gap-1 text-center md:text-left">
                <span className="text-3xs font-black uppercase tracking-widest text-red-700">
                  🔔 IMMEDIATE LOGISTICS PAYMENT DEMAND
                </span>
                <h4 className="text-sm font-black text-[#4F200D] leading-tight">
                  Captain Marcus Thorne has requested a payment check for {activeChild.name}.
                </h4>
                <p className="text-xs text-[#4F200D]/75">
                  Please authorize and settle the outstanding balance of <strong className="text-red-700 font-extrabold">${activeChild.monthlyFee}.00</strong> below to guarantee uninterrupted transportation services.
                </p>
              </div>
            </div>
            
            <button
              onClick={() => {
                const el = document.getElementById("checkout-panel");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="z-10 shrink-0 flex items-center gap-2 rounded-xl bg-[#4F200D] hover:bg-[#FF8400] text-white px-5 py-3 text-xs font-black tracking-wider uppercase shadow-md active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <CreditCard className="h-4 w-4" />
              Settle Balance Now
            </button>
          </div>
        )}

        {/* SECTION 1: LIVE TRACKING ROUTE (Only if child exists) */}
        {activeChild && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
                Active Telemetry
              </span>
              <h2 className="text-xl font-black text-[#4F200D] tracking-tight">
                Live Transit Map: {activeChild.name}
              </h2>
            </div>
            <SimulationMap />
          </div>
        )}

        {activeChild && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* COLUMN A: CHILD MANIFEST SETTINGS & ATTENDANCE HEATMAP (8/12 Columns) */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              
              {/* Part 1: Sibling details setup form */}
              <form onSubmit={handleUpdateProfile} className="bg-white border border-[#4F200D]/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-[#4F200D]/5 pb-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
                      Manifest Registry
                    </span>
                    <h3 className="text-lg font-black text-[#4F200D] tracking-tight">
                      Edit Sibling Transportation Profile
                    </h3>
                  </div>
                  <Sparkles className="h-5 w-5 text-[#FF8400]" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                      Student Name (Read Only)
                    </label>
                    <input
                      type="text"
                      value={activeChild.name}
                      disabled
                      className="w-full rounded-xl border border-[#4F200D]/5 p-3 text-sm font-bold text-[#4F200D]/40 bg-[#4F200D]/5"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        Age
                      </label>
                      <input
                        type="number"
                        value={editAge}
                        onChange={(e) => setEditAge(Number(e.target.value))}
                        className="w-full rounded-xl border border-[#4F200D]/10 p-3 text-sm font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider">
                        Grade Level
                      </label>
                      <input
                        type="text"
                        value={editGrade}
                        onChange={(e) => setEditGrade(e.target.value)}
                        className="w-full rounded-xl border border-[#4F200D]/10 p-3 text-sm font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                        placeholder="e.g. 4th Grade"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#FF8400]" />
                    Pickup Address (Geocoded Stop Point)
                  </label>
                  <input
                    type="text"
                    value={editPickup}
                    onChange={(e) => setEditPickup(e.target.value)}
                    className="w-full rounded-xl border border-[#4F200D]/10 p-3.5 text-sm font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                    placeholder="Enter pickup home address..."
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4F200D] uppercase tracking-wider flex items-center gap-1.5">
                    <Landmark className="h-4 w-4 text-[#FF8400]" />
                    Destination School
                  </label>
                  <input
                    type="text"
                    value={editDestination}
                    onChange={(e) => setEditDestination(e.target.value)}
                    className="w-full rounded-xl border border-[#4F200D]/10 p-3.5 text-sm font-semibold text-[#4F200D] bg-[#F6F1E9]/30 focus:outline-none focus:border-[#FF8400]"
                    placeholder="Enter school campus destination..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#4F200D] hover:bg-[#FF8400] text-white px-6 py-3.5 text-xs font-black tracking-wider shadow-md hover:scale-[1.02] transition-all duration-300 cursor-pointer w-fit"
                >
                  Save Manifest Coordinates
                </button>
              </form>

              {/* Part 2: Sibling Monthly Attendance heatmap */}
              <div className="bg-white border border-[#4F200D]/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-[#4F200D]/5 pb-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
                      Presence logs
                    </span>
                    <h3 className="text-lg font-black text-[#4F200D] tracking-tight">
                      Monthly Attendance Grid Calendar
                    </h3>
                  </div>
                  <CalendarDays className="h-5 w-5 text-[#4F200D]/40" />
                </div>

                {/* Heatmap Grid (30 blocks representing the month) */}
                <div className="flex flex-col gap-6">
                  <p className="text-xs text-[#4F200D]/60 leading-relaxed">
                    View safe boarding records verified by RFID scans for **May 2026**.
                  </p>

                  <div className="grid grid-cols-7 gap-3 select-none">
                    {/* Calendar Headings */}
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((dayName) => (
                      <span key={dayName} className="text-center text-4xs font-black text-[#4F200D]/40 uppercase tracking-widest">
                        {dayName}
                      </span>
                    ))}

                    {/* Heatmap Days */}
                    {activeChild.attendanceHistory.map((dayObj) => {
                      let dayClass = "bg-emerald-500 text-white border-emerald-500 hover:scale-105 shadow-md shadow-emerald-500/10";
                      let tooltip = `Day ${dayObj.day}: Present / Boarded`;

                      if (dayObj.status === "none") {
                        dayClass = "bg-slate-100 text-slate-400 border-slate-200";
                        tooltip = `Day ${dayObj.day}: Weekend`;
                      } else if (dayObj.status === "absent") {
                        dayClass = "bg-[#FF8400] text-white border-[#FF8400] hover:scale-105 shadow-md shadow-[#FF8400]/10";
                        tooltip = `Day ${dayObj.day}: Absent / Excused`;
                      }

                      return (
                        <div
                          key={dayObj.day}
                          title={tooltip}
                          className={`h-9 w-9 rounded-xl flex items-center justify-center border text-xs font-black transition-all duration-300 ${dayClass}`}
                        >
                          {dayObj.day}
                        </div>
                      );
                    })}
                  </div>

                  {/* Graph Legend indicators */}
                  <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-[#4F200D]/5 text-3xs font-extrabold text-[#4F200D]/70 uppercase tracking-wider">
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 bg-emerald-500 rounded-lg border border-emerald-600 shadow" />
                      <span>Safe Present Scans</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 bg-[#FF8400] rounded-lg border border-[#FF8400] shadow" />
                      <span>Excused Absence</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 bg-slate-100 rounded-lg border border-slate-200" />
                      <span>Weekend Blank</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* COLUMN B: EASY CHECKOUT PAYMENT SYSTEM (5/12 Columns) */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              
              {/* Part 1: Checkout Card Mockup & form */}
              <div id="checkout-panel" className="bg-white border border-[#4F200D]/10 rounded-2xl p-6 shadow-xl flex flex-col gap-6">
                <div className="flex items-center justify-between border-b border-[#4F200D]/5 pb-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
                      Secured Payments
                    </span>
                    <h3 className="text-lg font-black text-[#4F200D] tracking-tight">
                      Easy Monthly checkout Gateway
                    </h3>
                  </div>
                  <Wallet className="h-5 w-5 text-[#FF8400]" />
                </div>

                <div className="flex flex-col gap-6">
                  
                  {/* Glowing physical looking Card mockup */}
                  <div className="relative w-full h-[180px] rounded-2xl bg-gradient-to-br from-[#4F200D] via-[#4F200D]/95 to-[#FF8400] text-white p-5 shadow-2xl flex flex-col justify-between overflow-hidden border border-white/10 select-none">
                    {/* Glowing design background circles */}
                    <div className="absolute -top-16 -right-16 h-36 w-36 rounded-full bg-[#FFD93D]/20 blur-2xl pointer-events-none" />
                    
                    <div className="flex justify-between items-start z-10">
                      <div className="flex flex-col">
                        <span className="text-4xs font-black tracking-widest uppercase text-white/50">
                          LOGISTICS TRANSPONDER
                        </span>
                        <span className="text-xs font-black tracking-wider mt-0.5">
                          VANLINK GOLD PASS
                        </span>
                      </div>
                      
                      {/* Simulating chip */}
                      <div className="h-6 w-8 bg-[#FFD93D] rounded border border-amber-300 opacity-80" />
                    </div>

                    {/* Card number display */}
                    <div className="text-lg font-mono tracking-widest font-black text-white/90 my-2 z-10 text-center">
                      {cardNumber || "••••  ••••  ••••  ••••"}
                    </div>

                    <div className="flex justify-between items-end z-10">
                      <div className="flex flex-col">
                        <span className="text-5xs font-bold text-white/40 uppercase tracking-widest">
                          Cardholder
                        </span>
                        <span className="text-xs font-bold font-mono tracking-wide text-white/90 truncate max-w-[150px]">
                          {cardName.toUpperCase() || "SARAH MERCER"}
                        </span>
                      </div>

                      <div className="flex gap-4">
                        <div className="flex flex-col text-right">
                          <span className="text-5xs font-bold text-white/40 uppercase tracking-widest">
                            Expires
                          </span>
                          <span className="text-xs font-bold font-mono text-white/90">
                            {cardExpiry || "MM/YY"}
                          </span>
                        </div>
                        <div className="flex flex-col text-right">
                          <span className="text-5xs font-bold text-white/40 uppercase tracking-widest">
                            CVV
                          </span>
                          <span className="text-xs font-bold font-mono text-white/90">
                            {cardCvv || "•••"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Billing Details Counter */}
                  <div className="flex items-center justify-between p-4 bg-[#F6F1E9]/40 border border-[#4F200D]/5 rounded-xl text-sm font-black">
                    <span className="text-[#4F200D]/60 font-bold">Outstanding Balance:</span>
                    <span className="text-lg text-[#FF8400]">
                      {activeChild.paymentStatus === "unpaid" ? `$${activeChild.monthlyFee}.00` : "$0.00"}
                    </span>
                  </div>

                  {/* Payment form inputs */}
                  <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-4xs font-black text-[#4F200D]/60 uppercase tracking-widest">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        className="w-full rounded-lg border border-[#4F200D]/10 p-2.5 text-xs font-semibold text-[#4F200D] bg-[#F6F1E9]/20 focus:outline-none focus:border-[#FF8400]"
                        placeholder="e.g. SARAH MERCER"
                        required
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-4xs font-black text-[#4F200D]/60 uppercase tracking-widest">
                        Credit Card Number
                      </label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => handleCardNumberChange(e.target.value)}
                        maxLength={19}
                        className="w-full rounded-lg border border-[#4F200D]/10 p-2.5 text-xs font-semibold text-[#4F200D] bg-[#F6F1E9]/20 focus:outline-none focus:border-[#FF8400]"
                        placeholder="4000 1234 5678 9010"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1">
                        <label className="text-4xs font-black text-[#4F200D]/60 uppercase tracking-widest">
                          Expiry Code
                        </label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={(e) => handleExpiryChange(e.target.value)}
                          maxLength={5}
                          className="w-full rounded-lg border border-[#4F200D]/10 p-2.5 text-xs font-semibold text-[#4F200D] bg-[#F6F1E9]/20 focus:outline-none focus:border-[#FF8400]"
                          placeholder="MM/YY"
                          required
                        />
                      </div>
                      <div className="flex flex-col gap-1">
                        <label className="text-4xs font-black text-[#4F200D]/60 uppercase tracking-widest">
                          Verification CVV
                        </label>
                        <input
                          type="password"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ""))}
                          maxLength={3}
                          className="w-full rounded-lg border border-[#4F200D]/10 p-2.5 text-xs font-semibold text-[#4F200D] bg-[#F6F1E9]/20 focus:outline-none focus:border-[#FF8400]"
                          placeholder="•••"
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isPaying || activeChild.paymentStatus === "paid"}
                      className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#4F200D] hover:bg-[#FF8400] disabled:bg-slate-300 py-3.5 text-xs font-black tracking-widest text-[#F6F1E9] shadow-md transition-all duration-300 cursor-pointer mt-2"
                    >
                      <Lock className="h-4 w-4" />
                      {isPaying ? "SECURELY VERIFYING..." : activeChild.paymentStatus === "paid" ? "FULLY SETTLED" : `AUTHORIZE CHECKOUT`}
                    </button>
                  </form>

                </div>
              </div>

              {/* Part 2: Invoice Receipts log */}
              <div className="bg-white border border-[#4F200D]/10 rounded-2xl p-6 shadow-xl flex flex-col gap-4">
                <div className="flex flex-col gap-1 border-b border-[#4F200D]/5 pb-4">
                  <span className="text-2xs font-extrabold tracking-widest text-[#FF8400] uppercase">
                    Ledger logs
                  </span>
                  <h3 className="text-lg font-black text-[#4F200D] tracking-tight">
                    Billing Receipts manifest
                  </h3>
                </div>

                <div className="flex flex-col gap-3">
                  {activeChild.invoices.map((inv) => (
                    <div key={inv.id} className="flex items-center justify-between p-3.5 border border-[#4F200D]/5 rounded-xl text-xs bg-[#F6F1E9]/10">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F200D]/5 text-[#4F200D]">
                          <Receipt className="h-4 w-4" />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-extrabold">{inv.month}</span>
                          <span className="text-3xs text-[#4F200D]/40 font-bold">{inv.id} • Due {inv.dueDate}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-extrabold text-[#4F200D]">${inv.amount}.00</span>
                        
                        <span className={`inline-flex px-2 py-0.5 rounded text-4xs font-black uppercase border ${
                          inv.status === "paid"
                            ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                            : "bg-amber-50 text-amber-800 border-amber-200"
                        }`}>
                          {inv.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </main>

      <Footer />
      <Notifications />
    </div>
  );
}
