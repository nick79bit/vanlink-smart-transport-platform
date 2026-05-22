"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

// Student Attendance Day interface
export interface AttendanceDay {
  day: number;
  status: "present" | "absent" | "excused" | "none";
}

// Invoice details interface
export interface Invoice {
  id: string;
  month: string;
  amount: number;
  dueDate: string;
  status: "paid" | "unpaid" | "overdue";
}

export interface StopNode {
  id?: string;
  name: string;
  x: number;
  y: number;
  progress: number;
  type: "depot" | "stop" | "school";
}

// Student manifest interface (Extended)
export interface Student {
  id: string;
  name: string;
  avatar: string;
  parentName: string;
  parentPhone: string;
  stopName: string;
  stopProgress: number; // 0 to 100 along route
  isAbsent: boolean;
  boardingStatus: "pending" | "boarded" | "arrived" | "absent";
  boardingTime?: string;

  // New Parent-Controlled Fields
  age: number;
  grade: string;
  pickupAddress: string;
  destinationSchool: string;
  attendanceHistory: AttendanceDay[];
  paymentStatus: "paid" | "unpaid" | "overdue";
  monthlyFee: number;
  invoices: Invoice[];
  paymentReminderSent?: boolean;
}

// System Notification interface
export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "success" | "alert";
  timestamp: string;
  read: boolean;
}

// CMS Content interface
export interface CMSContent {
  heroTitle: string;
  heroSubtitle: string;
  statsTrips: string;
  statsOnTime: string;
  statsSafety: string;
  featureTitle1: string;
  featureDesc1: string;
  featureTitle2: string;
  featureDesc2: string;
  featureTitle3: string;
  featureDesc3: string;
}

interface AppContextProps {
  cmsContent: CMSContent;
  updateCMSContent: (newContent: Partial<CMSContent>) => void;
  students: Student[];
  updateStudent: (id: string, updates: Partial<Student>) => void;
  addStudent: (student: Omit<Student, "id" | "boardingStatus" | "isAbsent" | "attendanceHistory" | "invoices" | "paymentStatus">) => void;
  deleteStudent: (id: string) => void;

  // Multi-Role Login States
  userRole: "none" | "parent" | "driver";
  loginUser: (role: "parent" | "driver") => void;
  logoutUser: () => void;

  // Simulation Controls
  simulationState: "idle" | "running" | "paused" | "completed";
  startSimulation: () => void;
  pauseSimulation: () => void;
  resetSimulation: () => void;
  stepSimulation: () => void;
  currentStep: number;

  // Live Telemetry
  vanProgress: number; // 0 to 100
  vanSpeed: number; // km/h
  etaMinutes: number; // minutes
  geofenceActive: boolean;
  activeStopName: string;

  // Notifications
  notifications: SystemNotification[];
  triggerNotification: (title: string, message: string, type: SystemNotification["type"]) => void;
  clearNotifications: () => void;

  // New Premium Features
  stops: StopNode[];
  updateStop: (id: string, updates: Partial<StopNode>) => void;
  sendPaymentReminder: (studentId: string) => void;
}

// Helper to pre-populate attendance heatmap
const generateMockAttendance = (absentDays: number[]): AttendanceDay[] => {
  const history: AttendanceDay[] = [];
  for (let i = 1; i <= 30; i++) {
    const isWeekend = [2, 3, 9, 10, 16, 17, 23, 24, 30].includes(i);
    if (isWeekend) {
      history.push({ day: i, status: "none" }); // Weekend
    } else if (absentDays.includes(i)) {
      history.push({ day: i, status: "absent" });
    } else {
      history.push({ day: i, status: "present" });
    }
  }
  return history;
};

// Helper to pre-populate invoices
const generateMockInvoices = (idPrefix: string, fee: number): Invoice[] => [
  { id: `${idPrefix}-01`, month: "May 2026", amount: fee, dueDate: "05/01/2026", status: "unpaid" },
  { id: `${idPrefix}-02`, month: "April 2026", amount: fee, dueDate: "04/01/2026", status: "paid" },
  { id: `${idPrefix}-03`, month: "March 2026", amount: fee, dueDate: "03/01/2026", status: "paid" },
];

const defaultCMS: CMSContent = {
  heroTitle: "Smart Tracking For Premium School Transport",
  heroSubtitle: "VanLink connects parents, drivers, and schools in a premium, real-time ecosystem. Watch your child's journey with seamless WebGL 3D views, geofenced alerts, and live diagnostics.",
  statsTrips: "1000+",
  statsOnTime: "92.5%",
  statsSafety: "100%",
  featureTitle1: "Trip Started Alert",
  featureDesc1: "Receive an instant notification the second the school van leaves the depot.",
  featureTitle2: "10-Min Proximity Alert",
  featureDesc2: "Get a 'Get Ready' buzz when the van crosses the geofence 10 minutes away.",
  featureTitle3: "Boarding & Attendance",
  featureDesc3: "Your child's boarding is automatically logged with instant parent notifications.",
};

const defaultStudents: Student[] = [
  {
    id: "1",
    name: "Manasvi Patil",
    avatar: "👧",
    parentName: "Jyoti Patil",
    parentPhone: "01234567890",
    stopName: "Nagare nagar stop",
    stopProgress: 35,
    isAbsent: false,
    boardingStatus: "pending",
    age: 9,
    grade: "4th Grade",
    pickupAddress: "Nagare nagar stop",
    destinationSchool: "Guru Gobind Singh College School",
    attendanceHistory: generateMockAttendance([6, 14]),
    paymentStatus: "unpaid",
    monthlyFee: 120,
    invoices: generateMockInvoices("INV-MANU", 120),
  },
  {
    id: "2",
    name: "Advika Sharma",
    avatar: "👧",
    parentName: "Jyoti Sharma", // Siblings share parents to simplify logins
    parentPhone: "01234567890",
    stopName: "Sraf nagar stop",
    stopProgress: 65,
    isAbsent: false,
    boardingStatus: "pending",
    age: 11,
    grade: "6th Grade",
    pickupAddress: "Sraf nagar stop",
    destinationSchool: "Guru Gobind Singh College School",
    attendanceHistory: generateMockAttendance([12]),
    paymentStatus: "paid",
    monthlyFee: 135,
    invoices: [
      { id: "INV-MANU-01", month: "May 2026", amount: 135, dueDate: "05/01/2026", status: "paid" },
      { id: "INV-ADVA-02", month: "April 2026", amount: 135, dueDate: "04/01/2026", status: "paid" },
    ],
  },
  {
    id: "3",
    name: "Advik Shelke",
    avatar: "🧑",
    parentName: "Arun Shelke",
    parentPhone: "01234567890",
    stopName: "Samarat Sweets stop",
    stopProgress: 85,
    isAbsent: true,
    boardingStatus: "absent",
    age: 10,
    grade: "5th Grade",
    pickupAddress: "Samarat Sweets stop",
    destinationSchool: "Guru Gobind Singh College School",
    attendanceHistory: generateMockAttendance([4, 15, 21]),
    paymentStatus: "paid",
    monthlyFee: 120,
    invoices: generateMockInvoices("INV-ADV", 120),
  }
];

const defaultStops: StopNode[] = [
  { id: "depot", name: "Driver House", x: 50, y: 150, progress: 0, type: "depot" },
  { id: "1", name: "Nagare nagar stop", x: 250, y: 80, progress: 35, type: "stop" },
  { id: "2", name: "Sraf nagar stop", x: 480, y: 240, progress: 65, type: "stop" },
  { id: "3", name: "Samarat Sweets stop", x: 650, y: 120, progress: 85, type: "stop" },
  { id: "school", name: "Guru Gobind Singh College School", x: 750, y: 150, progress: 100, type: "school" },
];

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [cmsContent, setCmsContent] = useState<CMSContent>(defaultCMS);
  const [students, setStudents] = useState<Student[]>(defaultStudents);
  const [stops, setStops] = useState<StopNode[]>(defaultStops);
  const [notifications, setNotifications] = useState<SystemNotification[]>([]);

  // Simulated Logged In State
  const [userRole, setUserRole] = useState<AppContextProps["userRole"]>("none");

  // Simulation telemetry states
  const [simulationState, setSimulationState] = useState<AppContextProps["simulationState"]>("idle");
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [vanProgress, setVanProgress] = useState<number>(0);
  const [vanSpeed, setVanSpeed] = useState<number>(0);
  const [etaMinutes, setEtaMinutes] = useState<number>(30);
  const [geofenceActive, setGeofenceActive] = useState<boolean>(false);
  const [activeStopName, setActiveStopName] = useState<string>("Depot");

  // Flag to check if initial load from localStorage is complete
  const [isSyncComplete, setIsSyncComplete] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedCMS = localStorage.getItem("vanlink_cms");
      const storedStudents = localStorage.getItem("vanlink_students");
      const storedRole = localStorage.getItem("vanlink_user_role");
      const storedStops = localStorage.getItem("vanlink_stops");

      if (storedCMS) setCmsContent(JSON.parse(storedCMS));
      if (storedStudents) setStudents(JSON.parse(storedStudents));
      if (storedRole) setUserRole(storedRole as AppContextProps["userRole"]);
      if (storedStops) setStops(JSON.parse(storedStops));
      setIsSyncComplete(true);
    }
  }, []);

  // Reactively synchronize students to localStorage
  useEffect(() => {
    if (isSyncComplete && typeof window !== "undefined") {
      localStorage.setItem("vanlink_students", JSON.stringify(students));
    }
  }, [students, isSyncComplete]);

  // Reactively synchronize CMS to localStorage
  useEffect(() => {
    if (isSyncComplete && typeof window !== "undefined") {
      localStorage.setItem("vanlink_cms", JSON.stringify(cmsContent));
    }
  }, [cmsContent, isSyncComplete]);

  // Reactively synchronize stops to localStorage
  useEffect(() => {
    if (isSyncComplete && typeof window !== "undefined") {
      localStorage.setItem("vanlink_stops", JSON.stringify(stops));
    }
  }, [stops, isSyncComplete]);

  // Sync to localStorage
  const updateCMSContent = (newContent: Partial<CMSContent>) => {
    setCmsContent((prev) => ({ ...prev, ...newContent }));
  };

  const updateStudent = (id: string, updates: Partial<Student>) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));
  };

  const addStudent = (student: Omit<Student, "id" | "boardingStatus" | "isAbsent" | "attendanceHistory" | "invoices" | "paymentStatus">) => {
    const newStudentId = Math.random().toString(36).substring(2, 9) + Date.now().toString(36).substring(4);
    setStudents((prev) => {
      // Prevent duplicates if already present
      if (prev.some((s) => s.id === newStudentId)) return prev;

      const newStudent: Student = {
        ...student,
        id: newStudentId,
        isAbsent: false,
        boardingStatus: "pending",
        attendanceHistory: generateMockAttendance([]),
        paymentStatus: "unpaid",
        invoices: generateMockInvoices(`INV-${newStudentId}`, student.monthlyFee),
      };
      return [...prev, newStudent];
    });
  };

  const deleteStudent = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  };

  const updateStop = (id: string, updates: Partial<StopNode>) => {
    const targetStop = stops.find(s => s.id === id);
    if (!targetStop) return;
    const oldName = targetStop.name;
    const newName = updates.name !== undefined ? updates.name : oldName;

    setStops((prev) => prev.map((s) => (s.id === id ? { ...s, ...updates } : s)));

    if (updates.name !== undefined && updates.name !== oldName) {
      setStudents((prev) =>
        prev.map((student) =>
          student.stopName === oldName ? { ...student, stopName: newName } : student
        )
      );
    }

    triggerNotification(
      "Logistics Node Customized",
      `Logistics node "${oldName}" coordinates/details updated in real-time.`,
      "success"
    );
  };

  const sendPaymentReminder = (studentId: string) => {
    const student = students.find((s) => s.id === studentId);
    if (!student) return;
    updateStudent(studentId, { paymentReminderSent: true });
    triggerNotification(
      "Payment Alert Sent",
      `Outstanding balance reminder broadcasted to ${student.parentName} for child ${student.name}.`,
      "warning"
    );
  };

  // Login Handlers
  const loginUser = (role: "parent" | "driver") => {
    setUserRole(role);
    localStorage.setItem("vanlink_user_role", role);
    triggerNotification(
      "Secure Login Successful",
      `Welcome back! Authenticated as ${role === "parent" ? "Parent (Sarah Mercer)" : "Driver Dispatch Command"}.`,
      "success"
    );
  };

  const logoutUser = () => {
    setUserRole("none");
    localStorage.removeItem("vanlink_user_role");
    triggerNotification("Logged Out", "Session closed securely.", "info");
  };

  const triggerNotification = (title: string, message: string, type: SystemNotification["type"]) => {
    const newNotifId = Math.random().toString(36).substring(2, 9) + Date.now().toString(36).substring(4);
    const newNotif: SystemNotification = {
      id: newNotifId,
      title,
      message,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);

    // Optional browser audio chime
    if (typeof window !== "undefined" && (window.AudioContext || (window as any).webkitAudioContext)) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(type === "success" ? 880 : type === "warning" ? 440 : 554, ctx.currentTime);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } catch (e) {
        // audio context blocked or unsupported
      }
    }
  };

  const clearNotifications = () => setNotifications([]);

  // Live simulation tick controller
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (simulationState === "running") {
      timer = setInterval(() => {
        setVanProgress((prev) => {
          const next = prev + 1;

          // Speed fluctuates natural curves
          const baseSpeed = 38;
          const variance = Math.sin(next * 0.2) * 8 + Math.cos(next * 0.5) * 3;
          setVanSpeed(Math.round(baseSpeed + variance));

          const calculatedETA = Math.max(0, Math.ceil(30 - (next * 0.3)));
          setEtaMinutes(calculatedETA);

          if (next === 1) {
            setCurrentStep(1);
            setActiveStopName("Depot Departure");
            triggerNotification("Trip Started", "The school van has started the trip.", "info");
          }
          else if (next === 15) {
            setCurrentStep(2);
            setActiveStopName("On Route - Main Highway");
            triggerNotification("Live Tracking", "GPS telemetry link established. Van is navigating standard expressway.", "info");
          }
          else if (next === 30) {
            setGeofenceActive(true);
            triggerNotification("10-Min Alert", "Get Ready! The van is 10 minutes away from Nagare nagar stop.", "warning");
          }
          else if (next === 35) {
            setGeofenceActive(false);
            setCurrentStep(3);
            setVanSpeed(0);
            const manasvi = students.find(s => s.id === "1");
            if (manasvi && !manasvi.isAbsent) {
              updateStudent("1", { boardingStatus: "boarded", boardingTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });
              triggerNotification("Boarding Alert", "Manasvi Patil has boarded the van. Attendance marked in system.", "success");
            } else {
              triggerNotification("Roster Skipped", "Stop Nagare nagar stop bypassed: Student reported absent.", "info");
            }
          }
          else if (next === 36) {
            setVanSpeed(35);
          }
          else if (next === 60) {
            setGeofenceActive(true);
            triggerNotification("10-Min Alert", "Get Ready! The van is 10 minutes away from Sraf nagar stop.", "warning");
          }
          else if (next === 65) {
            setGeofenceActive(false);
            setCurrentStep(4);
            setVanSpeed(0);
            const advika = students.find(s => s.id === "2");
            if (advika && !advika.isAbsent) {
              updateStudent("2", { boardingStatus: "boarded", boardingTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });
              triggerNotification("Boarding & Attendance", "Advika Sharma has boarded. Safe transportation verified.", "success");
            } else {
              triggerNotification("Roster Skipped", "Stop Sraf nagar stop bypassed.", "info");
            }
          }
          else if (next === 66) {
            setVanSpeed(35);
          }
          else if (next === 80) {
            const advik = students.find(s => s.id === "3");
            if (advik && !advik.isAbsent) {
              setGeofenceActive(true);
              triggerNotification("10-Min Alert", "Get Ready! Van is 10 minutes away from Oakwood Heights.", "warning");
            } else {
              triggerNotification("Route Optimized", "Stop Samarat Sweet Heights: Student marked absent.", "info");
            }
          }
          else if (next === 85) {
            setGeofenceActive(false);
            const advik = students.find(s => s.id === "3");
            if (advik && !advik.isAbsent) {
              setVanSpeed(0);
              setCurrentStep(5);
              updateStudent("3", { boardingStatus: "boarded", boardingTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) });
              triggerNotification("Boarding Alert", "Advik Shelke has boarded the van.", "success");
            }
          }
          else if (next === 86) {
            setVanSpeed(40);
            setActiveStopName("Approaching School Campus");
          }
          else if (next >= 100) {
            setSimulationState("completed");
            setCurrentStep(6);
            setVanSpeed(0);
            setVanProgress(100);
            setActiveStopName("Arrived at School Guru Gobind Singh College School");

            // Mark all boarded students arrived
            students.forEach((s) => {
              if (s.boardingStatus === "boarded") {
                updateStudent(s.id, { boardingStatus: "arrived" });
              }
            });

            triggerNotification("Arrival Notification", "Your child has safely reached school campus. Guru Gobind Singh College School Arrival.", "success");
            clearInterval(timer);
            return 100;
          }

          return next;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [simulationState, students]);

  const startSimulation = () => {
    if (simulationState === "idle" || simulationState === "completed") {
      setVanProgress(0);
      setCurrentStep(0);
      students.forEach((s) => {
        if (!s.isAbsent) {
          updateStudent(s.id, { boardingStatus: "pending", boardingTime: undefined });
        } else {
          updateStudent(s.id, { boardingStatus: "absent" });
        }
      });
      clearNotifications();
    }
    setSimulationState("running");
  };

  const pauseSimulation = () => {
    setSimulationState("paused");
  };

  const resetSimulation = () => {
    setSimulationState("idle");
    setVanProgress(0);
    setVanSpeed(0);
    setEtaMinutes(30);
    setCurrentStep(0);
    setGeofenceActive(false);
    setActiveStopName("Depot");
    students.forEach((s) => {
      updateStudent(s.id, {
        boardingStatus: s.isAbsent ? "absent" : "pending",
        boardingTime: undefined
      });
    });
    clearNotifications();
  };

  const stepSimulation = () => {
    setVanProgress((prev) => {
      let next = prev;
      if (prev < 1) next = 1;
      else if (prev < 35) next = 35;
      else if (prev < 65) next = 65;
      else if (prev < 85) next = 85;
      else next = 100;
      return next;
    });
    if (simulationState === "idle") {
      setSimulationState("running");
    }
  };

  return (
    <AppContext.Provider
      value={{
        cmsContent,
        updateCMSContent,
        students,
        updateStudent,
        addStudent,
        deleteStudent,
        userRole,
        loginUser,
        logoutUser,
        simulationState,
        startSimulation,
        pauseSimulation,
        resetSimulation,
        stepSimulation,
        currentStep,
        vanProgress,
        vanSpeed,
        etaMinutes,
        geofenceActive,
        activeStopName,
        notifications,
        triggerNotification,
        clearNotifications,
        stops,
        updateStop,
        sendPaymentReminder,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
