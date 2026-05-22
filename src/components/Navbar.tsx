"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ShieldAlert, LogOut, LayoutDashboard, Compass, Lock } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { userRole, logoutUser, notifications } = useApp();
  const unreadCount = notifications.length;

  const handleLogout = () => {
    logoutUser();
    router.push("/");
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-[#4F200D]/10 bg-[#F6F1E9]/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo Brand with uploaded brand asset */}
          <div className="flex items-center">
            <Link href="/" className="group flex items-center gap-3">
              <div className="relative h-12 w-32 md:w-36 flex items-center justify-center overflow-hidden rounded-xl bg-transparent transition-transform group-hover:scale-[1.02] duration-300">
                <Image
                  src="/logo.png"
                  alt="VanLink Logo"
                  width={140}
                  height={40}
                  priority
                  className="object-contain"
                />
              </div>
            </Link>
          </div>

          {/* Navigation Links based on Login Session */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className={`flex items-center gap-2 text-sm font-extrabold tracking-wide transition-all duration-300 ${
                pathname === "/" 
                  ? "text-[#FF8400]" 
                  : "text-[#4F200D]/80 hover:text-[#FF8400]"
              }`}
            >
              <Compass className="h-4 w-4" />
              Home
            </Link>

            {/* Parent Link (Only if parent is logged in or for overview) */}
            {userRole === "parent" && (
              <Link
                href="/parent"
                className={`flex items-center gap-2 text-sm font-extrabold tracking-wide transition-all duration-300 ${
                  pathname === "/parent" 
                    ? "text-[#FF8400]" 
                    : "text-[#4F200D]/80 hover:text-[#FF8400]"
                }`}
              >
                <LayoutDashboard className="h-4 w-4" />
                Parent Dashboard
              </Link>
            )}

            {/* Admin Link (Only if driver is logged in) */}
            {userRole === "driver" && (
              <Link
                href="/admin"
                className={`flex items-center gap-2 text-sm font-extrabold tracking-wide transition-all duration-300 ${
                  pathname === "/admin" 
                    ? "text-[#FF8400]" 
                    : "text-[#4F200D]/80 hover:text-[#FF8400]"
                }`}
              >
                <LayoutDashboard className="h-4 w-4" />
                Dispatch Console
              </Link>
            )}
          </div>

          {/* Right Action buttons */}
          <div className="flex items-center gap-4">
            {unreadCount > 0 && (
              <div className="relative flex items-center justify-center h-10 w-10 rounded-xl bg-[#4F200D]/5 text-[#4F200D]">
                <ShieldAlert className="h-5 w-5 animate-bounce" />
                <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF8400] text-3xs font-bold text-white ring-2 ring-[#F6F1E9]">
                  {unreadCount}
                </span>
              </div>
            )}

            {userRole === "none" ? (
              <Link
                href="/login"
                className="group relative flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#4F200D] px-6 py-3 text-xs font-black tracking-wider text-[#F6F1E9] shadow-md shadow-[#4F200D]/20 transition-all hover:scale-[1.02] active:scale-[0.98] duration-300"
              >
                <span className="absolute inset-0 bg-[#FF8400] translate-y-full transition-transform duration-300 group-hover:translate-y-0" />
                <span className="relative flex items-center gap-2 group-hover:text-white">
                  <Lock className="h-3.5 w-3.5" />
                  Secure Login
                </span>
              </Link>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-2xs font-extrabold text-[#4F200D]/60 bg-[#4F200D]/5 px-3 py-1.5 rounded-lg border border-[#4F200D]/5 uppercase tracking-wider hidden sm:inline-block">
                  👤 {userRole === "parent" ? "Sarah (Parent)" : "Marcus (Driver)"}
                </span>
                
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center gap-2 rounded-xl bg-white border border-[#4F200D]/10 hover:border-red-200 hover:text-red-700 px-4 py-3 text-xs font-black tracking-wider text-[#4F200D] shadow-sm transition-all duration-300 cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </nav>
  );
}
