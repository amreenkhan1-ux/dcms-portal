"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Plus,
  FileText,
  Clock,
  ShieldCheck,
  Wallet,
  Search,
  Filter,
  Eye,
  TrendingUp,
  PieChart as PieChartIcon,
  Activity,
  UserCheck,
  ChevronRight,
  ArrowUpRight,
  Sparkles,
  AlertCircle,
  FilePlus,
  BarChart2,
  FileSpreadsheet,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Timer,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  User,
  Settings,
  LogOut,
  RefreshCw,
  Download,
  Calendar,
  Layers,
  MapPin,
  X
} from "lucide-react";

export default function OverviewPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  
  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [zoneFilter, setZoneFilter] = useState("ALL");
  const [dateFilter, setDateFilter] = useState("ALL");

  const [claims] = useState([
    {
      id: "1",
      policyNo: "#123455667",
      deceasedName: "Amreen",
      sumAssured: "Rs. 500",
      status: "Intimated",
      assignedInspector: "Unassigned",
      createdDate: "07/22/2026",
      zone: "Multan"
    },
    {
      id: "2",
      policyNo: "#123455668",
      deceasedName: "Tariq Mahmood",
      sumAssured: "Rs. 450,000",
      status: "Under Investigation",
      assignedInspector: "Insp. Kamran",
      createdDate: "07/21/2026",
      zone: "Lahore"
    },
    {
      id: "3",
      policyNo: "#123455669",
      deceasedName: "Shahida Parveen",
      sumAssured: "Rs. 1,200,000",
      status: "Approved",
      assignedInspector: "Insp. Usman",
      createdDate: "07/20/2026",
      zone: "Karachi"
    },
    {
      id: "4",
      policyNo: "#123455670",
      deceasedName: "Muhammad Bilal",
      sumAssured: "Rs. 850,000",
      status: "Closed",
      assignedInspector: "Insp. Raza",
      createdDate: "07/19/2026",
      zone: "Islamabad"
    }
  ]);

  const notificationsList = [
    { id: 1, title: "New Claim Intimation", desc: "Policy #123455667 lodged from Multan Zone", time: "10 mins ago", unread: true },
    { id: 2, title: "Investigation Report Uploaded", desc: "Insp. Kamran submitted verification for #123455668", time: "1 hour ago", unread: true },
    { id: 3, title: "NADRA Verisys Sync Successful", desc: "Batch verification completed for 14 claims", time: "3 hours ago", unread: true },
    { id: 4, title: "SLA Threshold Alert", desc: "Claim #123455612 nearing 14-day SLA deadline", time: "5 hours ago", unread: false }
  ];

  const recentActivities = [
    { id: 1, user: "Amreen (Clerk)", action: "Intimated new death claim", target: "#123455667", time: "12m ago", type: "create" },
    { id: 2, user: "System Automator", action: "NADRA Verification auto-passed", target: "#123455669", time: "1h ago", type: "system" },
    { id: 3, user: "Zonal Manager", action: "Assigned Inspector Kamran to", target: "#123455668", time: "2h ago", type: "update" },
    { id: 4, user: "Finance Ops", action: "Disbursed Sum Assured for", target: "#123455670", time: "4h ago", type: "success" }
  ];

  // Filtering Logic
  const filteredClaims = claims.filter((claim) => {
    const matchesSearch =
      claim.policyNo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.deceasedName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      claim.assignedInspector.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === "ALL" || claim.status.toUpperCase().replace(/\s+/g, '_') === statusFilter;
    const matchesZone = zoneFilter === "ALL" || claim.zone.toUpperCase() === zoneFilter;

    return matchesSearch && matchesStatus && matchesZone;
  });

  return (
    <div className={`min-h-screen font-sans transition-colors duration-200 ${darkMode ? "bg-slate-950 text-slate-100" : "bg-slate-50/60 text-slate-800"}`}>
      
      {/* GLOBAL NAVBAR / HEADER */}
      <header className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${darkMode ? "bg-slate-900/90 border-slate-800 text-slate-100" : "bg-white/90 border-slate-200/80 text-slate-800"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo & Breadcrumb */}
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 bg-slate-900 text-white rounded-xl flex items-center justify-center font-bold text-xs shadow-sm ring-1 ring-slate-800">
              SL
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight">STATE LIFE DCMS</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-semibold ${darkMode ? "bg-slate-800 text-slate-300" : "bg-slate-100 text-slate-600"}`}>v2.4 Enterprise</span>
              </div>
              <p className={`text-[11px] ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Death Claims Management System • Multan Zone</p>
            </div>
          </div>

          {/* Right Controls: Dark Mode, Notifications, User Profile */}
          <div className="flex items-center gap-3">
            
            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-xl border transition-all ${
                darkMode
                  ? "bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700"
                  : "bg-slate-100 border-slate-200/80 text-slate-600 hover:bg-slate-200/70"
              }`}
              title="Toggle Theme Mode"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Notifications Menu */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileMenu(false);
                }}
                className={`p-2 rounded-xl border relative transition-all ${
                  darkMode
                    ? "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                    : "bg-slate-100 border-slate-200/80 text-slate-600 hover:bg-slate-200/70"
                }`}
              >
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center ring-2 ring-white dark:ring-slate-950">
                  3
                </span>
              </button>

              {/* Notification Dropdown */}
              {showNotifications && (
                <div className={`absolute right-0 mt-3 w-80 sm:w-96 rounded-2xl shadow-xl border overflow-hidden z-50 ${darkMode ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-white border-slate-200 text-slate-800"}`}>
                  <div className={`p-3.5 border-b flex items-center justify-between ${darkMode ? "border-slate-800 bg-slate-900/50" : "border-slate-100 bg-slate-50"}`}>
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-slate-500" />
                      <span className="text-xs font-bold">Notifications</span>
                      <span className="px-1.5 py-0.2 bg-rose-500/10 text-rose-600 text-[10px] font-bold rounded-full">3 New</span>
                    </div>
                    <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-600">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60">
                    {notificationsList.map((n) => (
                      <div key={n.id} className={`p-3.5 hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors flex gap-3 ${n.unread ? (darkMode ? "bg-slate-800/30" : "bg-sky-50/30") : ""}`}>
                        <div className="w-2 h-2 rounded-full bg-sky-500 mt-1.5 shrink-0" />
                        <div className="space-y-0.5">
                          <p className="text-xs font-semibold">{n.title}</p>
                          <p className={`text-[11px] ${darkMode ? "text-slate-400" : "text-slate-500"}`}>{n.desc}</p>
                          <span className="text-[10px] text-slate-400 font-mono block pt-1">{n.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className={`p-2.5 text-center border-t text-[11px] font-semibold text-sky-600 hover:underline cursor-pointer ${darkMode ? "border-slate-800 bg-slate-900" : "border-slate-100 bg-slate-50"}`}>
                    Mark all as read
                  </div>
                </div>
              )}
            </div>

            {/* User Profile */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifications(false);
                }}
                className={`flex items-center gap-2.5 p-1.5 pr-3 rounded-xl border transition-all ${
                  darkMode
                    ? "bg-slate-800 border-slate-700 hover:bg-slate-700"
                    : "bg-slate-100 border-slate-200/80 hover:bg-slate-200/70"
                }`}
              >
                <div className="w-7 h-7 rounded-lg bg-slate-900 text-white font-bold text-xs flex items-center justify-center">
                  A
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-xs font-bold leading-none">Amreen</p>
                  <p className={`text-[10px] leading-tight ${darkMode ? "text-slate-400" : "text-slate-500"}`}>Senior Claims Officer</p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className={`absolute right-0 mt-3 w-56 rounded-2xl shadow-xl border overflow-hidden z-50 ${darkMode ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-white border-slate-200 text-slate-800"}`}>
                  <div className={`p-3.5 border-b ${darkMode ? "border-slate-800 bg-slate-800/40" : "border-slate-100 bg-slate-50/80"}`}>
                    <p className="text-xs font-bold">Amreen</p>
                    <p className="text-[11px] text-slate-400 font-mono">amreen.officer@statelife.com.pk</p>
                  </div>
                  <div className="p-1.5 space-y-0.5 text-xs font-medium">
                    <button className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors ${darkMode ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700"}`}>
                      <User className="w-4 h-4 text-slate-400" />
                      <span>Profile Settings</span>
                    </button>
                    <button className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors ${darkMode ? "hover:bg-slate-800 text-slate-300" : "hover:bg-slate-100 text-slate-700"}`}>
                      <Settings className="w-4 h-4 text-slate-400" />
                      <span>System Configurations</span>
                    </button>
                    <div className={`my-1 border-t ${darkMode ? "border-slate-800" : "border-slate-100"}`} />
                    <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg transition-colors text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30">
                      <LogOut className="w-4 h-4" />
                      <span>Log Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* PAGE TITLE BAR */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-2">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <span>Operations Hub</span>
              <span>/</span>
              <span className={darkMode ? "text-slate-200" : "text-slate-700"}>Zonal Claims Overview</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Dashboard Overview
            </h1>
            <p className={`text-xs ${darkMode ? "text-slate-400" : "text-slate-500"}`}>
              Real-time synchronization active •  NADRA  Live Sync
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition-all ${darkMode ? "bg-slate-900 border-slate-800 hover:bg-slate-800 text-slate-200" : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700"}`}>
              <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
              <span>Refresh Data</span>
            </button>
            <Link
              href="/entry"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs rounded-xl shadow-md transition-all dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
            >
              <Plus className="w-4 h-4" />
              <span>Intimate New Claim</span>
            </Link>
          </div>
        </div>

        {/* 1. QUICK STATS SECTION (Main 4 Top + 4 Sub Widgets) */}
        <div className="space-y-4">
          
          {/* Main 4 Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Total Claims */}
            <div className={`p-5 rounded-2xl border shadow-xs transition-all ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/80"}`}>
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Claims lodged</p>
                <div className={`p-2.5 rounded-xl ${darkMode ? "bg-slate-800 text-slate-200" : "bg-slate-100 text-slate-700"}`}>
                  <FileText className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-3xl font-extrabold mt-3 tracking-tight">1,428</h3>
              <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-medium text-slate-500">
                <span>All time records</span>
                <span className="text-emerald-600 font-bold flex items-center gap-0.5">+12% this mo</span>
              </div>
            </div>

            {/* Pending Inquiry */}
            <div className={`p-5 rounded-2xl border shadow-xs transition-all ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/80"}`}>
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Pending Intimations</p>
                <div className={`p-2.5 rounded-xl ${darkMode ? "bg-amber-950/40 text-amber-400" : "bg-amber-50 text-amber-600"}`}>
                  <Clock className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-3xl font-extrabold mt-3 tracking-tight">42</h3>
              <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-medium text-slate-500">
                <span>Action Required</span>
                <span className="text-amber-600 font-bold">12 High Priority</span>
              </div>
            </div>

            {/* NADRA Verisys */}
            <div className={`p-5 rounded-2xl border shadow-xs transition-all ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/80"}`}>
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">NADRA Verisys</p>
                <div className={`p-2.5 rounded-xl ${darkMode ? "bg-sky-950/40 text-sky-400" : "bg-sky-50 text-sky-600"}`}>
                  <ShieldCheck className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-3xl font-extrabold mt-3 tracking-tight">1,180</h3>
              <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-medium text-slate-500">
                <span>Verified Clean</span>
                <span className="text-sky-600 font-bold">98.4% Accuracy</span>
              </div>
            </div>

            {/* Total Sum Assured */}
            <div className={`p-5 rounded-2xl border shadow-xs transition-all ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/80"}`}>
              <div className="flex justify-between items-start">
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Sum Assured</p>
                <div className={`p-2.5 rounded-xl ${darkMode ? "bg-slate-800 text-slate-200" : "bg-slate-100 text-slate-700"}`}>
                  <Wallet className="w-4 h-4" />
                </div>
              </div>
              <h3 className="text-2xl font-extrabold mt-3 tracking-tight">Rs. 48.2M</h3>
              <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-medium text-slate-500">
                <span>Disbursed & Active</span>
                <span className="text-slate-600 dark:text-slate-300 font-bold">Zonal Limit Safe</span>
              </div>
            </div>

          </div>

          {/* REQUIREMENT #1: 4 Sub-Widgets Under Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            
            {/* Widget 1: Total Approved Claims */}
            <div className={`p-3.5 rounded-xl border flex items-center gap-3 ${darkMode ? "bg-slate-900/60 border-slate-800/80" : "bg-white/80 border-slate-200/60"}`}>
              <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Total Approved</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">892 Claims</p>
              </div>
            </div>

            {/* Widget 2: Under Investigation */}
            <div className={`p-3.5 rounded-xl border flex items-center gap-3 ${darkMode ? "bg-slate-900/60 border-slate-800/80" : "bg-white/80 border-slate-200/60"}`}>
              <div className="p-2 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Under Investigation</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">144 Active</p>
              </div>
            </div>

            {/* Widget 3: Closed Cases */}
            <div className={`p-3.5 rounded-xl border flex items-center gap-3 ${darkMode ? "bg-slate-900/60 border-slate-800/80" : "bg-white/80 border-slate-200/60"}`}>
              <div className="p-2 rounded-lg bg-slate-500/10 text-slate-600 dark:text-slate-400">
                <XCircle className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Closed / Repudiated</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">352 Cases</p>
              </div>
            </div>

            {/* Widget 4: Average Processing Time */}
            <div className={`p-3.5 rounded-xl border flex items-center gap-3 ${darkMode ? "bg-slate-900/60 border-slate-800/80" : "bg-white/80 border-slate-200/60"}`}>
              <div className="p-2 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
                <Timer className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-slate-400 uppercase">Avg Processing Time</p>
                <p className="text-sm font-extrabold text-slate-900 dark:text-slate-100">4.2 Days</p>
              </div>
            </div>

          </div>

        </div>

        {/* 2. REQUIREMENT #4: CHARTS SECTION WITH REAL-FEEL DATA & CATEGORIES */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          
          {/* Chart 1: Monthly Claims Trend */}
          <div className={`p-5 rounded-2xl border ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/80"}`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-sky-500" />
                <h3 className="text-xs font-bold uppercase tracking-wider">Monthly Claims Trend</h3>
              </div>
              <span className="text-[10px] font-mono text-slate-400">2026 Volume</span>
            </div>

            <div className="h-44 flex items-end justify-between gap-2 pt-6 px-1">
              {[
                { month: "Jan", count: 85 },
                { month: "Feb", count: 120 },
                { month: "Mar", count: 95 },
                { month: "Apr", count: 140 },
                { month: "May", count: 110 },
                { month: "Jun", count: 175 },
                { month: "Jul", count: 210 },
              ].map((item, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1.5 group">
                  <span className="text-[10px] font-mono opacity-0 group-hover:opacity-100 transition-opacity">{item.count}</span>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-md h-32 relative overflow-hidden flex items-end">
                    <div
                      style={{ height: `${(item.count / 210) * 100}%` }}
                      className="w-full bg-slate-800 dark:bg-slate-200 group-hover:bg-sky-500 transition-all rounded-t-md"
                    />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400">{item.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Chart 2: Approved vs Pending Ratio */}
          <div className={`p-5 rounded-2xl border ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/80"}`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <PieChartIcon className="w-4 h-4 text-emerald-500" />
                <h3 className="text-xs font-bold uppercase tracking-wider">Approval vs Pending</h3>
              </div>
              <span className="text-[10px] font-mono text-slate-400">Ratio</span>
            </div>

            <div className="mt-4 space-y-3.5 text-xs font-medium">
              <div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300 pb-1 text-[11px]">
                  <span>Approved & Disbursed</span>
                  <span className="font-bold">62.5% (892)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[62.5%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300 pb-1 text-[11px]">
                  <span>Under Field Investigation</span>
                  <span className="font-bold">10.1% (144)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[10.1%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300 pb-1 text-[11px]">
                  <span>Closed / Repudiated</span>
                  <span className="font-bold">24.6% (352)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-slate-400 h-full w-[24.6%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-600 dark:text-slate-300 pb-1 text-[11px]">
                  <span>New Intimations</span>
                  <span className="font-bold">2.8% (40)</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-sky-500 h-full w-[2.8%]" />
                </div>
              </div>
            </div>
          </div>

          {/* Chart 3: Claim Categories */}
          <div className={`p-5 rounded-2xl border ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/80"}`}>
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-purple-500" />
                <h3 className="text-xs font-bold uppercase tracking-wider">Claim Categories</h3>
              </div>
              <span className="text-[10px] font-mono text-slate-400">Distribution</span>
            </div>

            <div className="mt-4 space-y-3">
              {[
                { label: "Natural Death Claims", count: "820 Claims", pct: "57%", color: "bg-slate-800 dark:bg-slate-200" },
                { label: "Accidental Death Claims", count: "340 Claims", pct: "24%", color: "bg-sky-600" },
                { label: "Critical Illness Rider", count: "160 Claims", pct: "11%", color: "bg-amber-500" },
                { label: "Group Insurance Claims", count: "108 Claims", pct: "8%", color: "bg-purple-600" },
              ].map((cat, idx) => (
                <div key={idx} className={`p-2.5 rounded-xl border flex items-center justify-between text-xs ${darkMode ? "border-slate-800 bg-slate-800/30" : "border-slate-100 bg-slate-50/50"}`}>
                  <div className="flex items-center gap-2.5">
                    <div className={`w-2.5 h-2.5 rounded-full ${cat.color}`} />
                    <span className="font-semibold text-slate-700 dark:text-slate-300">{cat.label}</span>
                  </div>
                  <div className="text-right font-mono">
                    <span className="font-bold">{cat.count}</span>
                    <span className="text-[10px] text-slate-400 block">{cat.pct}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* 3. TABLE SECTION WITH ADVANCED FILTERS, SEARCH, & RECENT ACTIVITY PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          
          {/* Main Table Column (Takes 2 Cols) */}
          <div className={`lg:col-span-2 rounded-2xl border overflow-hidden ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/80"}`}>
            
            {/* Table Header Controls */}
            <div className="p-5 border-b border-slate-100 dark:border-slate-800 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold">Death Claim Intimations</h2>
                  <p className="text-xs text-slate-400">Showing {filteredClaims.length} records based on filters</p>
                </div>
                
                {/* Export Buttons */}
                <div className="flex items-center gap-2">
                  <button className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 ${darkMode ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`}>
                    <Download className="w-3.5 h-3.5 text-slate-400" />
                    <span>Export CSV</span>
                  </button>
                  <button className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 ${darkMode ? "border-slate-700 hover:bg-slate-800" : "border-slate-200 hover:bg-slate-50"}`}>
                    <Download className="w-3.5 h-3.5 text-slate-400" />
                    <span>Print Summary</span>
                  </button>
                </div>
              </div>

              {/* REQUIREMENT #8 & #9: Filters & Search with Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                
                {/* Search Field with Button */}
                <div className="sm:col-span-2 flex items-center gap-1">
                  <div className="relative flex-1">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search policy # or name..."
                      className={`w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border outline-none transition-all ${
                        darkMode ? "bg-slate-800 border-slate-700 focus:border-slate-500" : "bg-slate-50 border-slate-200 focus:bg-white focus:border-slate-400"
                      }`}
                    />
                  </div>
                  <button className="px-3 py-1.5 bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-semibold text-xs rounded-xl hover:opacity-90">
                    Search
                  </button>
                </div>

                {/* Status Dropdown Filter */}
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className={`py-1.5 px-3 text-xs rounded-xl border outline-none font-medium ${
                    darkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <option value="ALL">Status: All</option>
                  <option value="INTIMATED">Intimated</option>
                  <option value="UNDER_INVESTIGATION">Under Investigation</option>
                  <option value="APPROVED">Approved</option>
                  <option value="CLOSED">Closed</option>
                </select>

                {/* Zone Dropdown Filter */}
                <select
                  value={zoneFilter}
                  onChange={(e) => setZoneFilter(e.target.value)}
                  className={`py-1.5 px-3 text-xs rounded-xl border outline-none font-medium ${
                    darkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-slate-200"
                  }`}
                >
                  <option value="ALL">Zone: All</option>
                  <option value="MULTAN">Multan</option>
                  <option value="LAHORE">Lahore</option>
                  <option value="KARACHI">Karachi</option>
                  <option value="ISLAMABAD">Islamabad</option>
                </select>

              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className={`font-semibold border-b uppercase tracking-wider text-[10px] ${darkMode ? "bg-slate-800/40 border-slate-800 text-slate-400" : "bg-slate-50 border-slate-100 text-slate-500"}`}>
                  <tr>
                    <th className="px-4 py-3">Policy No</th>
                    <th className="px-4 py-3">Deceased Name</th>
                    <th className="px-4 py-3">Sum Assured</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Inspector</th>
                    <th className="px-4 py-3">Zone</th>
                    <th className="px-4 py-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${darkMode ? "divide-slate-800/60" : "divide-slate-100"}`}>
                  {filteredClaims.length > 0 ? (
                    filteredClaims.map((claim) => (
                      <tr key={claim.id} className={`transition-colors ${darkMode ? "hover:bg-slate-800/30" : "hover:bg-slate-50/80"}`}>
                        <td className="px-4 py-3.5 font-mono font-bold">{claim.policyNo}</td>
                        <td className="px-4 py-3.5 font-semibold">{claim.deceasedName}</td>
                        <td className="px-4 py-3.5 font-bold">{claim.sumAssured}</td>
                        <td className="px-4 py-3.5">
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${
                            claim.status === "Approved"
                              ? "bg-emerald-500/10 text-emerald-600"
                              : claim.status === "Under Investigation"
                              ? "bg-amber-500/10 text-amber-600"
                              : claim.status === "Closed"
                              ? "bg-slate-500/10 text-slate-500"
                              : "bg-sky-500/10 text-sky-600"
                          }`}>
                            {claim.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 opacity-70">{claim.assignedInspector}</td>
                        <td className="px-4 py-3.5 font-mono">{claim.zone}</td>
                        <td className="px-4 py-3.5 text-right">
                          <button className="font-semibold text-sky-600 hover:underline">View</button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center text-slate-400">
                        No claims match your search criteria.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>

          {/* REQUIREMENT #2: RECENT ACTIVITY PANEL */}
          <div className={`p-5 rounded-2xl border flex flex-col justify-between ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/80"}`}>
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-sky-500" />
                  <h3 className="text-xs font-bold uppercase tracking-wider">Live Recent Activity</h3>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              <div className="mt-4 space-y-4">
                {recentActivities.map((act) => (
                  <div key={act.id} className="flex items-start gap-3 text-xs">
                    <div className="w-2 h-2 rounded-full bg-slate-400 mt-1.5 shrink-0" />
                    <div className="space-y-0.5">
                      <p className="font-medium">
                        <span className="font-bold">{act.user}</span> {act.action}{" "}
                        <span className="font-mono font-bold text-sky-600">{act.target}</span>
                      </p>
                      <span className="text-[10px] text-slate-400 font-mono">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`mt-6 p-3 rounded-xl border text-xs text-center font-medium ${darkMode ? "border-slate-800 bg-slate-800/40 text-slate-400" : "border-slate-100 bg-slate-50 text-slate-500"}`}>
              Showing real-time audit log stream
            </div>
          </div>

        </div>

        {/* 4. REQUIREMENT #3: QUICK ACTIONS CARD */}
        <div className={`p-5 rounded-2xl border ${darkMode ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200/80"}`}>
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider">Quick Operational Actions</h3>
            <span className="text-[11px] text-slate-400">Single-click shortcuts</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 mt-4">
            <Link href="/entry" className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 text-center transition-all ${darkMode ? "border-slate-800 bg-slate-800/50 hover:bg-slate-800" : "border-slate-100 bg-slate-50 hover:bg-slate-100/80"}`}>
              <FilePlus className="w-5 h-5 text-sky-500" />
              <span className="text-xs font-bold">New Intimation</span>
            </Link>

            <Link href="/tracking" className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 text-center transition-all ${darkMode ? "border-slate-800 bg-slate-800/50 hover:bg-slate-800" : "border-slate-100 bg-slate-50 hover:bg-slate-100/80"}`}>
              <Search className="w-5 h-5 text-amber-500" />
              <span className="text-xs font-bold">Track Claim</span>
            </Link>

            <Link href="/investigation" className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 text-center transition-all ${darkMode ? "border-slate-800 bg-slate-800/50 hover:bg-slate-800" : "border-slate-100 bg-slate-50 hover:bg-slate-100/80"}`}>
              <UserCheck className="w-5 h-5 text-emerald-500" />
              <span className="text-xs font-bold">Assign Inspector</span>
            </Link>

            <Link href="/reports" className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 text-center transition-all ${darkMode ? "border-slate-800 bg-slate-800/50 hover:bg-slate-800" : "border-slate-100 bg-slate-50 hover:bg-slate-100/80"}`}>
              <FileSpreadsheet className="w-5 h-5 text-purple-500" />
              <span className="text-xs font-bold">Zonal Reports</span>
            </Link>

            <Link href="/fib" className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 text-center transition-all ${darkMode ? "border-slate-800 bg-slate-800/50 hover:bg-slate-800" : "border-slate-100 bg-slate-50 hover:bg-slate-100/80"}`}>
              <BarChart2 className="w-5 h-5 text-indigo-500" />
              <span className="text-xs font-bold">FIB Claims</span>
            </Link>

            <Link href="/settings" className={`p-3.5 rounded-xl border flex flex-col items-center gap-2 text-center transition-all ${darkMode ? "border-slate-800 bg-slate-800/50 hover:bg-slate-800" : "border-slate-100 bg-slate-50 hover:bg-slate-100/80"}`}>
              <Settings className="w-5 h-5 text-slate-500" />
              <span className="text-xs font-bold">Settings</span>
            </Link>
          </div>
        </div>

      </main>

      {/* 5. REQUIREMENT #10: ENTERPRISE FOOTER */}
      <footer className={`mt-12 border-t text-xs transition-colors ${darkMode ? "bg-slate-900 border-slate-800 text-slate-400" : "bg-white border-slate-200 text-slate-500"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <p className="font-semibold text-slate-700 dark:text-slate-300">
              State Life Insurance Corporation of Pakistan © 2026
            </p>
            <p className="text-[11px] text-slate-400">
              Death Claims Management System (DCMS) • Multan Zonal Operations Node
            </p>
          </div>

          <div className="flex items-center gap-6 font-medium text-[11px]">
            <a href="#" className="hover:underline">System Status</a>
            <a href="#" className="hover:underline">NADRA API Specs</a>
            <a href="#" className="hover:underline">Security Policy</a>
            <a href="#" className="hover:underline">Helpdesk</a>
          </div>
        </div>
      </footer>

    </div>
  );
}