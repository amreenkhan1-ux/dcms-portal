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
  Eye,
  Bell,
  FileCheck,
  Moon,
  RefreshCw
} from "lucide-react";

// Mock database entries
const initialClaimsData = [
  { 
    id: "CLM-883921", 
    policy: "PL-99281", 
    claimant: "Zainab Bibi", 
    amount: 545000, 
    status: "APPROVED", 
    step: "Completed",
    branch: "Multan Main",
    zone: "Multan"
  },
  { 
    id: "CLM-102943", 
    policy: "PL-44102", 
    claimant: "Muhammad Ali", 
    amount: 320000, 
    status: "PENDING_JV", 
    step: "Step 4: Journal Voucher",
    branch: "Lahore City",
    zone: "Lahore"
  },
  { 
    id: "CLM-492019", 
    policy: "PL-11029", 
    claimant: "Ayesha Khan", 
    amount: 750000, 
    status: "INTIMATED", 
    step: "Step 2: Requirements",
    branch: "Karachi Central",
    zone: "Karachi"
  },
  { 
    id: "CLM-771829", 
    policy: "PL-88301", 
    claimant: "Kamran Ahmed", 
    amount: 480000, 
    status: "REJECTED", 
    step: "Terminated",
    branch: "Islamabad West",
    zone: "Islamabad"
  },
];

export default function ClaimTrackingDashboard() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [branchFilter, setBranchFilter] = useState("ALL");

  const handleResetFilters = () => {
    setSearchTerm("");
    setStatusFilter("ALL");
    setBranchFilter("ALL");
  };

  const filteredClaims = initialClaimsData.filter((claim) => {
    const matchesSearch =
      claim.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.claimant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      claim.policy.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === "ALL" || claim.status === statusFilter;
    const matchesBranch = branchFilter === "ALL" || claim.branch === branchFilter;

    return matchesSearch && matchesStatus && matchesBranch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "APPROVED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-600 border border-emerald-200">
            <CheckCircle2 className="w-3 h-3" />
            Approved
          </span>
        );
      case "PENDING_JV":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-600 border border-amber-200">
            <Clock className="w-3 h-3" />
            Pending JV
          </span>
        );
      case "INTIMATED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-200">
            <FileText className="w-3 h-3" />
            Intimated
          </span>
        );
      case "REJECTED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-600 border border-rose-200">
            <XCircle className="w-3 h-3" />
            Rejected
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 font-sans p-6 lg:p-8 space-y-6">
      
      {/* TOP SYSTEM NAV BAR (Exact match with Overview) */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white font-bold flex items-center justify-center text-xs">
            SL
          </div>
          <div>
            <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wide">STATE LIFE DCMS <span className="text-[10px] font-normal text-slate-400">v2.4 Enterprise</span></h2>
            <p className="text-[11px] text-slate-400">Death Claims Management System • Multan Zone</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition">
            <Moon className="w-4 h-4" />
          </button>
          
          <div className="relative">
            <button className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition">
              <Bell className="w-4 h-4" />
            </button>
            <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">3</span>
          </div>

          <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs">
              A
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-slate-800 leading-none">Amreen</p>
              <p className="text-[10px] text-slate-400 leading-tight">Senior Claims Officer</p>
            </div>
          </div>
        </div>
      </div>

      {/* PAGE TITLE & ACTION HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
            <span>Operations Hub</span>
            <span>/</span>
            <span className="text-slate-600 font-semibold">Claim Tracking</span>
          </div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-1">
            Claims Operations & Audit Hub
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Real time synchronization active • Postgres SQL & NADRA API Live Sync
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 shadow-sm transition">
            <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
            <span>Refresh Data</span>
          </button>

          <Link
            href="/claims/new"
            className="inline-flex items-center gap-2 bg-[#0f172a] hover:bg-slate-800 text-white font-medium text-xs px-4 py-2.5 rounded-lg shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Intimate New Claim</span>
          </Link>
        </div>
      </div>

      {/* TOP METRICS CARDS (Overview Light Style Match) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Intimated</p>
            <p className="text-3xl font-extrabold font-mono text-slate-900 mt-2">04</p>
            <p className="text-[10px] text-emerald-600 font-bold mt-2">+100% active</p>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 text-slate-600 border border-slate-100">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-amber-500 uppercase tracking-wider">Awaiting Action</p>
            <p className="text-3xl font-extrabold font-mono text-slate-900 mt-2">02</p>
            <p className="text-[10px] text-amber-600 font-bold mt-2">Action Required</p>
          </div>
          <div className="p-3 rounded-xl bg-amber-50 text-amber-500 border border-amber-100">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider">Settled Claims</p>
            <p className="text-3xl font-extrabold font-mono text-slate-900 mt-2">01</p>
            <p className="text-[10px] text-emerald-600 font-bold mt-2">Disbursed Clean</p>
          </div>
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-rose-500 uppercase tracking-wider">Rejected</p>
            <p className="text-3xl font-extrabold font-mono text-slate-900 mt-2">01</p>
            <p className="text-[10px] text-rose-500 font-bold mt-2">Closed / Terminated</p>
          </div>
          <div className="p-3 rounded-xl bg-rose-50 text-rose-500 border border-rose-100">
            <XCircle className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* FILTERS TOOLBAR */}
      <div className="bg-white border border-slate-200/80 p-3.5 rounded-2xl shadow-sm flex flex-col sm:flex-row gap-3 items-center justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search Claim ID, Policy, or Claimant..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-slate-400"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700 font-medium focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="INTIMATED">Intimated</option>
            <option value="PENDING_JV">Pending JV</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
          </select>

          <select
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs text-slate-700 font-medium focus:outline-none"
          >
            <option value="ALL">All Branches</option>
            <option value="Multan Main">Multan Main</option>
            <option value="Lahore City">Lahore City</option>
            <option value="Karachi Central">Karachi Central</option>
            <option value="Islamabad West">Islamabad West</option>
          </select>

          <button
            onClick={handleResetFilters}
            className="p-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-500 hover:bg-slate-100 transition"
            title="Reset Filters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* TABLE SECTION */}
      <div className="border border-slate-200/80 rounded-2xl bg-white overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-slate-600" />
            <h2 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Claims Tracking Ledger
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {filteredClaims.length} Records Found
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/80 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="p-4">Claim ID</th>
                <th className="p-4">Policy No</th>
                <th className="p-4">Beneficiary Name</th>
                <th className="p-4 text-right">Net Valuation</th>
                <th className="p-4 text-center">Pipeline Progress</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {filteredClaims.length > 0 ? (
                filteredClaims.map((claim) => (
                  <tr key={claim.id} className="hover:bg-slate-50 transition">
                    <td className="p-4 font-mono font-bold text-blue-600">
                      {claim.id}
                      <span className="block text-[10px] text-slate-400 font-sans font-normal">{claim.branch}</span>
                    </td>
                    <td className="p-4 font-mono font-semibold text-slate-700">{claim.policy}</td>
                    <td className="p-4 font-semibold text-slate-800">{claim.claimant}</td>
                    <td className="p-4 text-right font-mono font-bold text-slate-900">
                      Rs. {claim.amount.toLocaleString()}
                    </td>
                    <td className="p-4 text-center space-y-1">
                      <div>{getStatusBadge(claim.status)}</div>
                      <span className="block text-[10px] text-slate-400 font-mono">{claim.step}</span>
                    </td>
                    <td className="p-4 text-center">
                      <Link
                        href={`/claims/requirements?id=${claim.id}`}
                        className="inline-flex items-center gap-1 text-xs bg-white border border-slate-200 hover:bg-slate-50 px-3 py-1 rounded-lg text-slate-700 font-medium transition shadow-sm"
                      >
                        <Eye className="w-3.5 h-3.5 text-slate-400" />
                        <span>Audit Trace</span>
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-400 italic">
                    No matching records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}