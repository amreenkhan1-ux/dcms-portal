"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Clock,
  CheckCircle2,
  XCircle,
  Plus,
  Search,
  RotateCcw,
  FileSpreadsheet,
  Download,
  Eye,
  TrendingUp,
  PieChart as PieChartIcon,
  Activity,
  UserCheck,
  ShieldCheck,
  Calendar,
  Building2,
  Bell,
  ArrowUpDown,
  FileCheck,
  Layers
} from "lucide-react";

// Mock database entries mimicking the DCMS pipeline records
const initialClaimsData = [
  { 
    id: "CLM-883921", 
    policy: "PL-99281", 
    claimant: "Zainab Bibi", 
    amount: 545000, 
    status: "APPROVED", 
    step: "Completed",
    branch: "Multan Main",
    zone: "Multan",
    date: "2026-07-20",
    officer: "Kamran Shah"
  },
  { 
    id: "CLM-102943", 
    policy: "PL-44102", 
    claimant: "Muhammad Ali", 
    amount: 320000, 
    status: "PENDING_JV", 
    step: "Step 4: Journal Voucher",
    branch: "Lahore City",
    zone: "Lahore",
    date: "2026-07-21",
    officer: "Usman Tariq"
  },
  { 
    id: "CLM-492019", 
    policy: "PL-11029", 
    claimant: "Ayesha Khan", 
    amount: 750000, 
    status: "INTIMATED", 
    step: "Step 2: Requirements",
    branch: "Karachi Central",
    zone: "Karachi",
    date: "2026-07-22",
    officer: "Raza Ahmed"
  },
  { 
    id: "CLM-771829", 
    policy: "PL-88301", 
    claimant: "Kamran Ahmed", 
    amount: 480000, 
    status: "REJECTED", 
    step: "Terminated",
    branch: "Islamabad West",
    zone: "Islamabad",
    date: "2026-07-19",
    officer: "Saima Malik"
  },
];

export default function ClaimsDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [branchFilter, setBranchFilter] = useState("ALL");
  const [zoneFilter, setZoneFilter] = useState("ALL");

  // Reset Filters Function
  const handleResetFilters = () => {
    setSearchTerm("");
    setStatusFilter("ALL");
    setBranchFilter("ALL");
    setZoneFilter("ALL");
  };

  // Filtering Logic for Audit Trail Table (Preserving core logic)
  const filteredClaims = initialClaimsData.filter((claim) => {
    const matchesSearch =
      claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.claimant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.policy.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "ALL" || claim.status === statusFilter;
    const matchesBranch = branchFilter === "ALL" || claim.branch === branchFilter;
    const matchesZone = zoneFilter === "ALL" || claim.zone === zoneFilter;

    return matchesSearch && matchesStatus && matchesBranch && matchesZone;
  });

  // Helper Badge Formatter
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "APPROVED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Approved / Settled
          </span>
        );
      case "PENDING_JV":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock className="w-3.5 h-3.5" />
            Pending Account JV
          </span>
        );
      case "INTIMATED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <FileText className="w-3.5 h-3.5" />
            Intimated
          </span>
        );
      case "REJECTED":
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-400 border border-rose-500/20">
            <XCircle className="w-3.5 h-3.5" />
            Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-500/10 text-purple-400 border border-purple-500/20">
            <ShieldCheck className="w-3.5 h-3.5" />
            Under Investigation
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 sm:p-6 lg:p-8 selection:bg-indigo-500 selection:text-white">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* TOP HEADER & BREADCRUMB */}
        <div className="space-y-4 border-b border-slate-800/80 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            
            {/* Left: Breadcrumbs & System Sync Info */}
            <div className="space-y-1">
              <nav className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <Link href="/" className="hover:text-slate-200 transition">Operations</Link>
                <span>/</span>
                <span className="text-indigo-400">Claims Tracking Hub</span>
              </nav>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400">
                DCMS Operations Center
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Real-time synchronization, audit tracking, and lifecycle control matrices
              </p>
            </div>

            {/* Right: Date, Notifications, Profile, & Launch Button */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-400">
                <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                <span>2026-07-23 • Live Sync</span>
              </div>

              <button className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 relative transition">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 rounded-full" />
              </button>

              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-200">
                <div className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px] font-bold">
                  A
                </div>
                <span>Amreen</span>
              </div>

              {/* Enhanced Action Button */}
              <Link
                href="/claims/new"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <Plus className="w-4 h-4 stroke-[3]" />
                <span>Launch New Intimation</span>
              </Link>
            </div>
          </div>
        </div>

        {/* QUICK SUMMARY PANEL */}
        <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-4 sm:p-5 backdrop-blur-sm shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 mb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Layers className="w-4 h-4 text-indigo-400" />
              Executive Metrics & SLA Performance
            </h3>
            <span className="text-[11px] font-mono text-slate-500">Live Ledger Aggregates</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 space-y-1">
              <p className="text-[10px] font-bold uppercase text-slate-400">Total Claims</p>
              <p className="text-lg font-extrabold font-mono text-slate-100">04 Files</p>
              <span className="text-[10px] text-emerald-400 flex items-center gap-0.5 font-medium">
                <TrendingUp className="w-3 h-3" /> +100% active
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 space-y-1">
              <p className="text-[10px] font-bold uppercase text-amber-400">In Progress</p>
              <p className="text-lg font-extrabold font-mono text-amber-300">02 Files</p>
              <span className="text-[10px] text-slate-500 font-medium">Pending Steps</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 space-y-1">
              <p className="text-[10px] font-bold uppercase text-emerald-400">Completed</p>
              <p className="text-lg font-extrabold font-mono text-emerald-300">01 Settled</p>
              <span className="text-[10px] text-emerald-400 font-medium">100% Disbursed</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 space-y-1">
              <p className="text-[10px] font-bold uppercase text-rose-400">Rejected</p>
              <p className="text-lg font-extrabold font-mono text-rose-300">01 Claim</p>
              <span className="text-[10px] text-slate-500 font-medium">Ineligible</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 space-y-1">
              <p className="text-[10px] font-bold uppercase text-indigo-400">Net Valuation</p>
              <p className="text-lg font-extrabold font-mono text-indigo-300">Rs. 2.09M</p>
              <span className="text-[10px] text-slate-500 font-medium">Total Ledger</span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 space-y-1">
              <p className="text-[10px] font-bold uppercase text-sky-400">Avg Cycle Time</p>
              <p className="text-lg font-extrabold font-mono text-sky-300">3.8 Days</p>
              <span className="text-[10px] text-emerald-400 font-medium">-12% vs SLA Limit</span>
            </div>
          </div>
        </div>

        {/* ANALYTICS COUNTER WIDGETS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Card 1 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg hover:border-slate-700 transition-all duration-200 group relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Files Intimated</span>
              <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:scale-110 transition-transform">
                <FileText className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-3xl font-black font-mono text-slate-100">04</span>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                +100% Volume
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-2 border-t border-slate-800/60 pt-2">
              All active records in lifecycle
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg hover:border-amber-500/30 transition-all duration-200 group relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">Awaiting Action</span>
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 group-hover:scale-110 transition-transform">
                <Clock className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-3xl font-black font-mono text-amber-400">02</span>
              <span className="text-xs font-semibold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-full">
                SLA Active
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-2 border-t border-slate-800/60 pt-2">
              Pending JV & Requirements
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg hover:border-emerald-500/30 transition-all duration-200 group relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-500 uppercase tracking-wider">Settled Transactions</span>
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-3xl font-black font-mono text-emerald-400">01</span>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                Disbursed
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-2 border-t border-slate-800/60 pt-2">
              Payment Voucher generated
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg hover:border-rose-500/30 transition-all duration-200 group relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-500 uppercase tracking-wider">Rejected / Returned</span>
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/20 group-hover:scale-110 transition-transform">
                <XCircle className="w-5 h-5" />
              </div>
            </div>
            <div className="mt-3 flex items-baseline justify-between">
              <span className="text-3xl font-black font-mono text-rose-400">01</span>
              <span className="text-xs font-semibold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full">
                Terminated
              </span>
            </div>
            <p className="text-[11px] text-slate-500 mt-2 border-t border-slate-800/60 pt-2">
              Failed verification criteria
            </p>
          </div>

        </div>

        {/* CLAIM LIFECYCLE PROCESSING TIMELINE */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 shadow-xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
              <Activity className="w-4 h-4 text-indigo-400" />
              Standard DCMS Claim Lifecycle Pipeline
            </h3>
            <span className="text-[11px] font-mono text-slate-500">6-Stage SLA Workflow</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-2 mt-4 text-center">
            {[
              { stage: "1. Intimation", desc: "Lodged", active: true },
              { stage: "2. Requirements", desc: "Docs Upload", active: true },
              { stage: "3. Investigation", desc: "NADRA Sync", active: false },
              { stage: "4. Journal Voucher", desc: "JV Creation", active: false },
              { stage: "5. Payment Voucher", desc: "Finance Approval", active: false },
              { stage: "6. Settlement", desc: "Disbursed", active: false },
            ].map((st, i) => (
              <div
                key={i}
                className={`p-2.5 rounded-xl border text-xs transition-all ${
                  st.active
                    ? "bg-indigo-600/10 border-indigo-500/40 text-indigo-300 font-bold"
                    : "bg-slate-950/40 border-slate-800 text-slate-500 font-medium"
                }`}
              >
                <p className="text-[11px] font-bold">{st.stage}</p>
                <p className="text-[10px] opacity-75">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* DYNAMIC SEARCH & MULTI-FILTER TOOLBAR */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl space-y-3 shadow-xl">
          <div className="flex flex-col lg:flex-row gap-3">
            
            {/* Search Field */}
            <div className="flex-1 flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search by Claim ID, Policy #, or Beneficiary Name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition shadow-inner"
                />
              </div>
              <button className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs rounded-xl transition shadow-md shadow-indigo-600/20">
                Search
              </button>
            </div>

            {/* Quick Export Controls */}
            <div className="flex items-center gap-2">
              <button className="px-3 py-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-semibold text-slate-300 flex items-center gap-1.5 transition">
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" />
                <span>Export Excel</span>
              </button>
              <button className="px-3 py-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-semibold text-slate-300 flex items-center gap-1.5 transition">
                <Download className="w-3.5 h-3.5 text-rose-400" />
                <span>PDF Report</span>
              </button>
            </div>
          </div>

          {/* Secondary Dropdown Filters */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2.5 pt-2 border-t border-slate-800/60">
            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 font-medium"
            >
              <option value="ALL">All Lifecycle Statuses</option>
              <option value="INTIMATED">Intimated</option>
              <option value="PENDING_JV">Pending Account JV</option>
              <option value="APPROVED">Approved / Settled</option>
              <option value="REJECTED">Rejected</option>
            </select>

            {/* Branch Filter */}
            <select
              value={branchFilter}
              onChange={(e) => setBranchFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 font-medium"
            >
              <option value="ALL">All Branches</option>
              <option value="Multan Main">Multan Main</option>
              <option value="Lahore City">Lahore City</option>
              <option value="Karachi Central">Karachi Central</option>
              <option value="Islamabad West">Islamabad West</option>
            </select>

            {/* Zone Filter */}
            <select
              value={zoneFilter}
              onChange={(e) => setZoneFilter(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 font-medium"
            >
              <option value="ALL">All Zones</option>
              <option value="Multan">Multan</option>
              <option value="Lahore">Lahore</option>
              <option value="Karachi">Karachi</option>
              <option value="Islamabad">Islamabad</option>
            </select>

            {/* Date Range Filter Placeholder */}
            <select className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-indigo-500 font-medium">
              <option value="ALL">Date Range: All</option>
              <option value="TODAY">Today</option>
              <option value="WEEK">This Week</option>
              <option value="MONTH">This Month</option>
            </select>

            {/* Reset Filters */}
            <button
              onClick={handleResetFilters}
              className="col-span-2 sm:col-span-1 px-3 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-semibold text-slate-400 hover:text-slate-200 flex items-center justify-center gap-1.5 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>
        </div>

        {/* AUDIT TRAIL DATA TABLE & RECENT ACTIVITY PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main Table Grid */}
          <div className="lg:col-span-2 border border-slate-800 rounded-2xl bg-slate-900/40 overflow-hidden shadow-2xl flex flex-col justify-between">
            <div>
              <div className="p-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileCheck className="w-4 h-4 text-indigo-400" />
                  <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                    Claim Records Ledger
                  </h2>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Showing {filteredClaims.length} of {initialClaimsData.length} records
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-950 text-[11px] font-bold text-slate-400 uppercase tracking-wider sticky top-0">
                      <th className="p-4">
                        <span className="flex items-center gap-1">Claim Ref <ArrowUpDown className="w-3 h-3 text-slate-600" /></span>
                      </th>
                      <th className="p-4">Policy No</th>
                      <th className="p-4">Beneficiary Name</th>
                      <th className="p-4 text-right">Net Valuation</th>
                      <th className="p-4 text-center">Lifecycle Status</th>
                      <th className="p-4 text-center">System Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 font-sans text-xs sm:text-sm">
                    {filteredClaims.length > 0 ? (
                      filteredClaims.map((claim) => (
                        <tr key={claim.id} className="hover:bg-slate-800/40 transition-colors group">
                          
                          {/* Claim Ref */}
                          <td className="p-4 font-mono font-bold text-indigo-400 group-hover:text-indigo-300">
                            <div>
                              <span>{claim.id}</span>
                              <span className="block text-[10px] text-slate-500 font-sans font-normal">{claim.branch}</span>
                            </div>
                          </td>

                          {/* Policy No */}
                          <td className="p-4 font-mono text-slate-300 font-semibold">{claim.policy}</td>

                          {/* Beneficiary */}
                          <td className="p-4 text-slate-200 font-semibold">
                            <div>
                              <span>{claim.claimant}</span>
                              <span className="block text-[10px] text-slate-500 font-normal">Officer: {claim.officer}</span>
                            </div>
                          </td>

                          {/* Amount */}
                          <td className="p-4 text-right font-mono font-bold text-slate-200">
                            Rs. {claim.amount.toLocaleString()}
                          </td>

                          {/* Lifecycle Status & Step */}
                          <td className="p-4 text-center space-y-1">
                            <div>{getStatusBadge(claim.status)}</div>
                            <span className="block text-[10px] text-slate-400 font-mono">
                              {claim.step}
                            </span>
                          </td>

                          {/* System Actions */}
                          <td className="p-4">
                            <div className="flex items-center justify-center gap-1.5">
                              {/* Audit Trace Link */}
                              <Link
                                href={`/claims/requirements?id=${claim.id}`}
                                className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-indigo-500 hover:text-indigo-300 text-slate-400 transition"
                                title="Audit Trace & Requirements"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </Link>

                              <button
                                className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition"
                                title="Download Claim Dossier"
                              >
                                <Download className="w-3.5 h-3.5" />
                              </button>

                              <button
                                className="p-2 rounded-lg bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-slate-200 transition"
                                title="Assign Inspector / Officer"
                              >
                                <UserCheck className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>

                        </tr>
                      ))
                    ) : (
                      /* Enhanced Empty State */
                      <tr>
                        <td colSpan={6} className="p-12 text-center">
                          <div className="max-w-xs mx-auto space-y-3">
                            <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500">
                              <Search className="w-6 h-6" />
                            </div>
                            <p className="text-sm font-semibold text-slate-300">No matching claims found</p>
                            <p className="text-xs text-slate-500">
                              Try clearing or adjusting search filters to locate ledger records.
                            </p>
                            <button
                              onClick={handleResetFilters}
                              className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg transition"
                            >
                              Reset Search Criteria
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Footer Pagination Bar */}
            <div className="p-3 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between text-xs text-slate-400">
              <span>Showing 1 to {filteredClaims.length} entries</span>
              <div className="flex items-center gap-1 font-mono">
                <button className="px-2.5 py-1 rounded border border-slate-800 hover:bg-slate-800">Prev</button>
                <button className="px-2.5 py-1 rounded bg-indigo-600 text-white font-bold">1</button>
                <button className="px-2.5 py-1 rounded border border-slate-800 hover:bg-slate-800">Next</button>
              </div>
            </div>
          </div>

          {/* Recent Activity Stream Panel */}
          <div className="border border-slate-800 rounded-2xl bg-slate-900/40 p-5 space-y-4 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-indigo-400" />
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                    Audit & Operational Stream
                  </h3>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              </div>

              <div className="space-y-4 mt-4">
                {[
                  {
                    id: 1,
                    title: "Claim CLM-883921 Settled",
                    desc: "Payment Voucher #PV-9912 disbursed",
                    time: "10 mins ago",
                    type: "success"
                  },
                  {
                    id: 2,
                    title: "Journal Voucher Generated",
                    desc: "JV step updated for CLM-102943",
                    time: "45 mins ago",
                    type: "warning"
                  },
                  {
                    id: 3,
                    title: "NADRA Verisys Sync Auto-Passed",
                    desc: "Biometric validation for Zainab Bibi",
                    time: "2 hours ago",
                    type: "info"
                  },
                  {
                    id: 4,
                    title: "Claim CLM-771829 Terminated",
                    desc: "Policy age threshold discrepancy noted",
                    time: "4 hours ago",
                    type: "danger"
                  }
                ].map((act) => (
                  <div key={act.id} className="flex items-start gap-3 text-xs">
                    <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                      act.type === "success" ? "bg-emerald-400" :
                      act.type === "warning" ? "bg-amber-400" :
                      act.type === "danger" ? "bg-rose-400" : "bg-blue-400"
                    }`} />
                    <div className="space-y-0.5">
                      <p className="font-semibold text-slate-200">{act.title}</p>
                      <p className="text-slate-400 text-[11px]">{act.desc}</p>
                      <span className="text-[10px] text-slate-500 font-mono block pt-0.5">{act.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] text-slate-400 text-center font-medium">
              Real-time PostgreSQL Audit Logging Enabled
            </div>
          </div>

        </div>

        {/* CHARTS & ANALYTICS VISUALIZATION SECTION */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          
          {/* Monthly Trend */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-sky-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Monthly Claims Intake
                </h3>
              </div>
              <span className="text-[10px] font-mono text-slate-500">2026 Volume</span>
            </div>

            <div className="h-36 flex items-end justify-between gap-2 pt-6 px-2">
              {[
                { month: "Jan", val: 40 },
                { month: "Feb", val: 65 },
                { month: "Mar", val: 50 },
                { month: "Apr", val: 80 },
                { month: "May", val: 60 },
                { month: "Jun", val: 95 },
                { month: "Jul", val: 110 },
              ].map((m, idx) => (
                <div key={idx} className="flex-1 flex flex-col items-center gap-1 group">
                  <div className="w-full bg-slate-800 rounded-t h-28 relative overflow-hidden flex items-end">
                    <div
                      style={{ height: `${(m.val / 110) * 100}%` }}
                      className="w-full bg-indigo-500 group-hover:bg-indigo-400 transition-all rounded-t"
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 font-semibold">{m.month}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Status Distribution */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <PieChartIcon className="w-4 h-4 text-emerald-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Claims Ratio by Status
                </h3>
              </div>
              <span className="text-[10px] font-mono text-slate-500">Distribution</span>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-slate-400 pb-1 text-[11px]">
                  <span>Approved & Disbursed</span>
                  <span className="font-bold text-slate-200">25.0% (1)</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full w-[25%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 pb-1 text-[11px]">
                  <span>Pending Journal Voucher</span>
                  <span className="font-bold text-slate-200">25.0% (1)</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-amber-500 h-full w-[25%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 pb-1 text-[11px]">
                  <span>Intimated Requirements</span>
                  <span className="font-bold text-slate-200">25.0% (1)</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full w-[25%]" />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-slate-400 pb-1 text-[11px]">
                  <span>Rejected / Terminated</span>
                  <span className="font-bold text-slate-200">25.0% (1)</span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-rose-500 h-full w-[25%]" />
                </div>
              </div>
            </div>
          </div>

          {/* Branch Distribution */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 shadow-xl md:col-span-2 lg:col-span-1">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-purple-400" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Regional Branch Volume
                </h3>
              </div>
              <span className="text-[10px] font-mono text-slate-500">Zonal Breakdown</span>
            </div>

            <div className="mt-4 space-y-2.5">
              {[
                { name: "Multan Main Branch", count: "1 File", pct: "25%", color: "bg-blue-500" },
                { name: "Lahore City Branch", count: "1 File", pct: "25%", color: "bg-amber-500" },
                { name: "Karachi Central Branch", count: "1 File", pct: "25%", color: "bg-indigo-500" },
                { name: "Islamabad West Branch", count: "1 File", pct: "25%", color: "bg-rose-500" },
              ].map((br, i) => (
                <div key={i} className="p-2 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${br.color}`} />
                    <span className="font-semibold text-slate-300">{br.name}</span>
                  </div>
                  <span className="font-mono text-slate-400 font-bold">{br.count}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ENTERPRISE FOOTER */}
        <footer className="border-t border-slate-800/80 pt-6 text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Death Claims Management System (DCMS) • State Life Insurance</p>
          <div className="flex items-center gap-4 font-medium">
            <a href="#" className="hover:text-slate-300 transition">Security Policy</a>
            <a href="#" className="hover:text-slate-300 transition">NADRA Verisys Sync</a>
            <a href="#" className="hover:text-slate-300 transition">System Helpdesk</a>
          </div>
        </footer>

      </div>
    </div>
  );
}