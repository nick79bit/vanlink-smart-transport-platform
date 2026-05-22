import React from "react";
import { Compass, PhoneCall, Mail, MapPin, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#4F200D] py-12 text-[#F6F1E9]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF8400] text-[#F6F1E9]">
                <Compass className="h-5 w-5 rotate-45" />
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                VAN<span className="text-[#FFD93D]">LINK</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-[#F6F1E9]/70 leading-relaxed">
              VanLink redefines modern school transportation. By combining state-of-the-art WebGL tracking dashboards, geofencing parameters, and direct-to-parent telemetry, we guarantee safety, punctuality, and complete peace of mind.
            </p>
          </div>

          {/* Quick Info Links */}
          <div>
            <h4 className="text-xs font-bold tracking-widest text-[#FFD93D] uppercase">
              Technology Stack
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-[#F6F1E9]/80">
              <li className="flex items-center gap-1 hover:text-white transition-colors duration-200">
                Next.js 16 (App Router)
              </li>
              <li className="flex items-center gap-1 hover:text-white transition-colors duration-200">
                Three.js (WebGL 3D Canvas)
              </li>
              <li className="flex items-center gap-1 hover:text-white transition-colors duration-200">
                Tailwind CSS v4.0
              </li>
              <li className="flex items-center gap-1 hover:text-white transition-colors duration-200">
                Framer Motion & GSAP
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-xs font-bold tracking-widest text-[#FFD93D] uppercase">
              Connect With Us
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-[#F6F1E9]/80">
              <li className="flex items-center gap-2">
                <PhoneCall className="h-4 w-4 text-[#FF8400]" />
                <span>+1 (800) 555-VANLINK</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-[#FF8400]" />
                <span>support@vanlink-logistics.com</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#FF8400]" />
                <span>Horizon Tech Campus, Suite 404</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#F6F1E9]/10 pt-8 text-center text-xs text-[#F6F1E9]/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} VanLink Smart Logistics Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors duration-200">Safety Standards</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
