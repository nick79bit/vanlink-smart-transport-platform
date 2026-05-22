"use client";

import React, { useRef, useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { Compass, Clock, MapPin, Gauge } from "lucide-react";

export default function SimulationMap() {
  const {
    vanProgress,
    vanSpeed,
    etaMinutes,
    geofenceActive,
    activeStopName,
    students,
    simulationState,
    stops,
  } = useApp();

  const pathRef = useRef<SVGPathElement>(null);
  const [vanCoords, setVanCoords] = useState({ x: 50, y: 150 });
  const [routeLength, setRouteLength] = useState(0);

  // SVG dimensions
  const mapWidth = 800;
  const mapHeight = 350;

  // Helper to generate dynamic cubic Bezier spline connecting all stops
  const generatePathD = (nodes: typeof stops) => {
    if (nodes.length === 0) return "";
    let d = `M ${nodes[0].x} ${nodes[0].y}`;
    for (let i = 1; i < nodes.length; i++) {
      const prev = nodes[i - 1];
      const curr = nodes[i];
      const dx = curr.x - prev.x;
      // Generate control points for organic Bezier curvature
      const cp1x = prev.x + dx * 0.4;
      const cp1y = prev.y;
      const cp2x = curr.x - dx * 0.4;
      const cp2y = curr.y;
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
    }
    return d;
  };

  const pathD = generatePathD(stops);

  // Measure path length on mount and whenever stops coordinates are customized
  useEffect(() => {
    if (pathRef.current) {
      setRouteLength(pathRef.current.getTotalLength());
    }
  }, [pathD]);

  // Update van coordinates along path based on progress percentage
  useEffect(() => {
    if (pathRef.current && routeLength > 0) {
      const length = (vanProgress / 100) * routeLength;
      try {
        const point = pathRef.current.getPointAtLength(length);
        setVanCoords({ x: point.x, y: point.y });
      } catch (e) {
        // Fallback if browser doesn't support getPointAtLength
      }
    }
  }, [vanProgress, routeLength]);

  return (
    <div className="flex flex-col gap-6 w-full rounded-2xl bg-[#F6F1E9] border border-[#4F200D]/10 p-6 shadow-xl relative overflow-hidden">
      {/* Background elegant grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f200d05_1px,transparent_1px),linear-gradient(to_bottom,#4f200d05_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      {/* Top telemetry bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 z-10">
        <div className="flex items-center gap-3 bg-white border border-[#4F200D]/5 rounded-xl p-3 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FFD93D]/30 text-[#4F200D]">
            <Gauge className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-3xs font-bold tracking-widest text-[#4F200D]/50 uppercase">Current Speed</span>
            <span className="text-sm font-extrabold text-[#4F200D]">{simulationState === "running" ? `${vanSpeed} km/h` : "0 km/h"}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white border border-[#4F200D]/5 rounded-xl p-3 shadow-sm">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#FF8400]/20 text-[#FF8400]">
            <Clock className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-3xs font-bold tracking-widest text-[#4F200D]/50 uppercase">ETA to School</span>
            <span className="text-sm font-extrabold text-[#4F200D]">{simulationState === "completed" ? "Arrived" : `${etaMinutes} mins`}</span>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-white border border-[#4F200D]/5 rounded-xl p-3 shadow-sm col-span-2 md:col-span-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#4F200D]/10 text-[#4F200D]">
            <MapPin className="h-5 w-5" />
          </div>
          <div className="flex flex-col truncate">
            <span className="text-3xs font-bold tracking-widest text-[#4F200D]/50 uppercase">Active Logistics Node</span>
            <span className="text-sm font-extrabold text-[#4F200D] truncate">{activeStopName}</span>
          </div>
        </div>
      </div>

      {/* SVG Map Canvas */}
      <div className="relative w-full overflow-x-auto rounded-xl border border-[#4F200D]/5 bg-white shadow-inner p-2 min-w-[700px] z-10 select-none">
        <svg viewBox={`0 0 ${mapWidth} ${mapHeight}`} className="w-full h-auto">
          {/* Custom filters for glowing lines and glowing highlights */}
          <defs>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#4F200D" floodOpacity="0.15" />
            </filter>
          </defs>

          {/* Styled Map Background Landscaping */}
          {/* River */}
          <path d="M 0 280 Q 200 240 400 300 T 800 270" fill="none" stroke="#dbeafe" strokeWidth="24" strokeLinecap="round" opacity="0.6" />
          {/* Forests/Parks */}
          <rect x="120" y="30" width="80" height="60" rx="10" fill="#f0fdf4" stroke="#dcfce7" strokeWidth="2" />
          <text x="160" y="65" textAnchor="middle" fill="#166534" fontSize="10" fontWeight="bold">1000+</text>

          <rect x="520" y="40" width="100" height="50" rx="10" fill="#f0fdf4" stroke="#dcfce7" strokeWidth="2" />
          <text x="570" y="70" textAnchor="middle" fill="#166534" fontSize="10" fontWeight="bold">Sraf nagar</text>

          <rect x="300" y="160" width="90" height="70" rx="10" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="2" />
          <text x="345" y="200" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="bold">Sraf nagar</text>

          {/* MAIN CONNECTING ROAD PATHWAY (Glows neon orange) */}
          <path
            ref={pathRef}
            d={pathD}
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Glowing active path trace representing current driving route */}
          <path
            d={pathD}
            fill="none"
            stroke="#FF8400"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={routeLength}
            strokeDashoffset={routeLength - (vanProgress / 100) * routeLength}
            filter="url(#glow)"
            opacity="0.9"
            className="transition-all duration-300"
          />

          {/* Render circular designated geofences around Stops */}
          {stops.map((stop, idx) => {
            if (stop.type !== "stop") return null;

            // Link stop to student details to check for absence
            const studentId = stop.id;
            const student = students.find((s) => s.id === studentId);
            const isAbsent = student?.isAbsent;

            // Check if geofence is active for this stop
            // Trigger 10-min warning geofence visualization (pulsing ring)
            const isGeofenceActive = geofenceActive && (
              (stop.id === "1" && vanProgress >= 28 && vanProgress <= 35) ||
              (stop.id === "2" && vanProgress >= 58 && vanProgress <= 65) ||
              (stop.id === "3" && vanProgress >= 78 && vanProgress <= 85)
            );

            return (
              <g key={idx}>
                {/* Geofence Ring */}
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r="45"
                  fill="none"
                  stroke={isAbsent ? "#cbd5e1" : isGeofenceActive ? "#ff8400" : "#ffd93d"}
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity={isAbsent ? 0.3 : isGeofenceActive ? 0.8 : 0.4}
                  className={isGeofenceActive ? "animate-pulse" : ""}
                />
                {isGeofenceActive && (
                  <circle
                    cx={stop.x}
                    cy={stop.y}
                    r="45"
                    fill="#ff8400"
                    opacity="0.06"
                    className="scale-95 animate-ping origin-center"
                    style={{ transformOrigin: `${stop.x}px ${stop.y}px` }}
                  />
                )}
              </g>
            );
          })}

          {/* Render Stops Nodes */}
          {stops.map((stop, idx) => {
            const student = stop.id ? students.find((s) => s.id === stop.id) : null;
            const isAbsent = student?.isAbsent;
            const isBoarded = student?.boardingStatus === "boarded" || student?.boardingStatus === "arrived";

            // Colors based on state
            let pinColor = "#cbd5e1"; // grey
            if (stop.type === "depot") pinColor = "#4F200D";
            else if (stop.type === "school") pinColor = "#FF8400";
            else if (isAbsent) pinColor = "#cbd5e1";
            else if (isBoarded) pinColor = "#22c55e"; // green boarded
            else pinColor = "#FFD93D"; // yellow pending

            return (
              <g key={idx} filter="url(#shadow)" className="cursor-pointer">
                {/* Node pin halo */}
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r={stop.type !== "stop" ? "12" : "9"}
                  fill={pinColor}
                  className="transition-colors duration-300"
                />

                {/* Inner dot */}
                <circle
                  cx={stop.x}
                  cy={stop.y}
                  r="4"
                  fill="#ffffff"
                />

                {/* Stop Labels */}
                <text
                  x={stop.x}
                  y={stop.y - (stop.type !== "stop" ? 18 : 14)}
                  textAnchor="middle"
                  fill="#4F200D"
                  fontSize="10"
                  fontWeight="black"
                  className="bg-white px-1"
                >
                  {stop.name}
                </text>

                {/* Mini State indicator badge */}
                {isAbsent && (
                  <text x={stop.x} y={stop.y + 16} textAnchor="middle" fill="#ef4444" fontSize="8" fontWeight="bold">
                    ABSENT
                  </text>
                )}
                {isBoarded && (
                  <text x={stop.x} y={stop.y + 16} textAnchor="middle" fill="#22c55e" fontSize="8" fontWeight="bold">
                    BOARDED
                  </text>
                )}
              </g>
            );
          })}

          {/* ACTIVE MOVING VAN PIN (Pulsing marker) */}
          <g transform={`translate(${vanCoords.x}, ${vanCoords.y})`} filter="url(#shadow)" className="transition-transform duration-300 ease-out">
            {/* Outer high-visibility radar wave */}
            <circle cx="0" cy="0" r="16" fill="#FF8400" opacity="0.25" className="animate-ping" />
            <circle cx="0" cy="0" r="8" fill="#4F200D" stroke="#FF8400" strokeWidth="2.5" />
            <circle cx="0" cy="0" r="2.5" fill="#ffffff" />
          </g>
        </svg>
      </div>

      {/* Geofence Alert Notification Banner inside Map Panel */}
      {geofenceActive && (
        <div className="absolute inset-x-0 bottom-4 mx-auto max-w-sm bg-amber-50 border border-amber-200 text-amber-900 px-4 py-3 rounded-xl shadow-lg flex items-center gap-3 animate-bounce z-20">
          <div className="flex h-3 w-3 rounded-full bg-amber-500 animate-ping" />
          <p className="text-2xs font-extrabold tracking-wide uppercase">
            ⚠️ GEOFENCE PULSE: Proximity radar warning triggers (10-Min mark)
          </p>
        </div>
      )}
    </div>
  );
}
