"use client";

import React, { useEffect, useState, useRef } from "react";
import { useApp, SystemNotification } from "@/context/AppContext";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck, AlertCircle, Info, X } from "lucide-react";

export default function Notifications() {
  const { notifications } = useApp();
  const [visibleNotifs, setVisibleNotifs] = useState<SystemNotification[]>([]);
  const seenIds = useRef<Set<string>>(new Set());

  // On mount, mark existing notifications as seen so we don't display old toast alerts
  useEffect(() => {
    notifications.forEach((n) => seenIds.current.add(n.id));
  }, []);

  // Monitor notifications array to push new unread items to visible state
  useEffect(() => {
    if (notifications.length > 0) {
      // Find all notifications that we haven't processed yet
      const unseen = notifications.filter((n) => !seenIds.current.has(n.id));
      
      if (unseen.length > 0) {
        // Mark them as seen immediately
        unseen.forEach((n) => seenIds.current.add(n.id));

        // Add them to visible state, ensuring no duplicates are introduced
        setVisibleNotifs((prev) => {
          const filteredPrev = prev.filter((p) => !unseen.some((u) => u.id === p.id));
          return [...unseen, ...filteredPrev].slice(0, 3); // Max 3 visible at once
        });

        // Set individual timers to dismiss each new notification after 5 seconds
        unseen.forEach((notif) => {
          setTimeout(() => {
            setVisibleNotifs((prev) => prev.filter((n) => n.id !== notif.id));
          }, 5000);
        });
      }
    }
  }, [notifications]);

  const dismissNotification = (id: string) => {
    setVisibleNotifs((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
      <AnimatePresence>
        {visibleNotifs.map((notif) => {
          // Visual configs based on notification type
          let typeClass = "border-sky-200 bg-white text-sky-900 shadow-sky-500/5";
          let IconComp = Info;
          let accentBar = "bg-sky-500";

          if (notif.type === "success") {
            typeClass = "border-emerald-200 bg-white text-emerald-950 shadow-emerald-500/5";
            IconComp = ShieldCheck;
            accentBar = "bg-emerald-500";
          } else if (notif.type === "warning") {
            typeClass = "border-amber-200 bg-white text-amber-950 shadow-amber-500/5";
            IconComp = AlertCircle;
            accentBar = "bg-[#FF8400]";
          }

          return (
            <motion.div
              key={notif.id}
              layout
              initial={{ opacity: 0, x: -100, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className={`pointer-events-auto relative flex flex-col w-full rounded-2xl border p-5 shadow-2xl backdrop-blur-xl transition-all duration-300 ${typeClass}`}
            >
              {/* Left Accent Bar */}
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-2xl ${accentBar}`} />

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 mt-0.5">
                  <IconComp className="h-5 w-5" />
                </div>
                
                <div className="flex flex-col gap-1 w-full pr-6">
                  <span className="text-2xs font-extrabold tracking-widest text-[#4F200D]/50 uppercase">
                    SYSTEM ALERT • {notif.timestamp}
                  </span>
                  <h4 className="text-sm font-black tracking-tight text-[#4F200D]">
                    {notif.title}
                  </h4>
                  <p className="text-xs font-medium text-[#4F200D]/70 leading-relaxed">
                    {notif.message}
                  </p>
                </div>

                <button
                  onClick={() => dismissNotification(notif.id)}
                  className="absolute top-4 right-4 flex items-center justify-center h-6 w-6 rounded-lg text-[#4F200D]/40 hover:text-[#4F200D] hover:bg-[#4F200D]/5 transition-colors duration-200 focus:outline-none"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
