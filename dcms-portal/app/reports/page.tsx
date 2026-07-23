"use client";

import { useState } from "react";

export default function ReportsPage() {
  const [selectedZone, setSelectedZone] = useState("Multan Zone");
  const [selectedMonth, setSelectedMonth] = useState("July 2026");

  return (
    <main className="flex-1 p-8">
      {/* Top Header & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <p className="text-xs text-slate-500 font-medium">
            Death Claims Management System / <span className="text-slate-800 font-semibold">Executive Reports</span>
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">
            Zonal Performance & Regulatory Analytics
          </h1>
        </div>

        {/* Global Filters */}
        <div className="flex items-center gap-3">
          <select
            value={selectedZone}
            onChange={(e) => setSelectedZone(e.target.value)}
            className="text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 outline-none font-semibold text-slate-700 shadow-sm cursor-pointer"
          >
            <option>Multan Zone</option>
            <option>Lahore Zone</option>
            <option>Karachi Zone</option>
            <option>Head Office HQ</option>
          </select>

          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="text-xs bg-white border border-slate-300 rounded-lg px-3 py-2 outline-none font-semibold text-slate-700 shadow-sm cursor-pointer"
          >
            <option>July 2026</option>
            <option>June 2026</option>
            <option>May 2026</option>
            <option>Q2 2026 Summary</option>
          </select>

          <button
            onClick={() => alert("Generating Master SECP Executive Report...")}
            className="bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs px-4 py-2 rounded-lg shadow-sm transition"
          >
            + Export SECP Return
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Total Claims Received</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">1,420</p>
          <div className="flex items-center justify-between mt-3 text-[11px]">
            <span className="text-emerald-600 font-bold">↑ 12% vs last month</span>
            <span className="text-slate-400">Target: 1,500</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Total Capital Disbursed</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">Rs 18.4M</p>
          <div className="flex items-center justify-between mt-3 text-[11px]">
            <span className="text-sky-600 font-bold">100% Budget Met</span>
            <span className="text-slate-400">Direct EFT</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Average Settlement (TAT)</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">11.4 Days</p>
          <div className="flex items-center justify-between mt-3 text-[11px]">
            <span className="text-emerald-600 font-bold">↓ 2.1 Days faster</span>
            <span className="text-slate-400">SLA: 15 Days</span>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-semibold text-slate-500">Claim Approval Rate</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-2">94.2%</p>
          <div className="flex items-center justify-between mt-3 text-[11px]">
            <span className="text-amber-600 font-bold">5.8% Repudiated/Fraud</span>
            <span className="text-slate-400">Audited</span>
          </div>
        </div>
      </div>

      {/* Visual Trend Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Monthly Trend Bar Visualizer */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Monthly Settlement & Processing Trends</h3>
              <p className="text-xs text-slate-500">Claims settled vs pending investigation over the last 6 months</p>
            </div>
            <div className="flex gap-4 text-xs font-medium">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-sky-600"></span> Approved</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span> Under Investigation</span>
            </div>
          </div>

          {/* Pure Tailwind CSS Trend Bars */}
          <div className="h-48 flex items-end justify-between gap-4 pt-8 pb-2 px-4 border-b border-slate-100">
            {[
              { month: "Feb", approved: 60, pending: 20 },
              { month: "Mar", approved: 75, pending: 15 },
              { month: "Apr", approved: 65, pending: 25 },
              { month: "May", approved: 85, pending: 10 },
              { month: "Jun", approved: 90, pending: 12 },
              { month: "Jul", approved: 95, pending: 8 },
            ].map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end gap-1">
                <div className="w-full max-w-[36px] bg-slate-100 rounded-t-lg overflow-hidden flex flex-col justify-end h-full">
                  <div style={{ height: `${bar.pending}%` }} className="bg-amber-400 w-full transition-all"></div>
                  <div style={{ height: `${bar.approved}%` }} className="bg-sky-600 w-full transition-all"></div>
                </div>
                <span className="text-[11px] font-semibold text-slate-500 mt-2">{bar.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Rapid Export Panel */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-slate-900 text-sm mb-1">Official Regulatory Exports</h3>
            <p className="text-xs text-slate-500 mb-4">Formatted downloads for SECP, Internal Audit, and Ministry reporting.</p>

            <div className="space-y-3">
              <button
                onClick={() => alert("Downloading Claims Master Ledger PDF...")}
                className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition text-xs font-semibold text-slate-700"
              >
                <span className="flex items-center gap-2">📄 Claims Master Ledger</span>
                <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded">PDF</span>
              </button>

              <button
                onClick={() => alert("Downloading Monthly Audit Excel...")}
                className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition text-xs font-semibold text-slate-700"
              >
                <span className="flex items-center gap-2">📊 Zonal Audit Register</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold">XLSX</span>
              </button>

              <button
                onClick={() => alert("Downloading Turnaround Time (TAT) Analysis...")}
                className="w-full flex items-center justify-between p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition text-xs font-semibold text-slate-700"
              >
                <span className="flex items-center gap-2">⏱️ SLA & TAT Delay Analysis</span>
                <span className="text-[10px] bg-sky-100 text-sky-700 px-2 py-0.5 rounded font-bold">CSV</span>
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 text-[10px] text-slate-400">
            Last synced with State Life Central DB: <span className="font-mono text-slate-600">Today at 10:45 AM</span>
          </div>
        </div>
      </div>

      {/* Regional Zone Performance Comparison Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center bg-slate-50/50">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">Zone-Wise Performance Breakdown</h3>
            <p className="text-xs text-slate-500">Cross-zone operational tracking for {selectedMonth}</p>
          </div>
          <span className="text-xs font-mono font-bold text-sky-600 bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            Active Zones: 4
          </span>
        </div>

        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="text-[10px] text-slate-400 uppercase tracking-wider border-b border-slate-200 bg-slate-50">
              <th className="px-6 py-3">Zone Office</th>
              <th className="px-6 py-3">Total Intake</th>
              <th className="px-6 py-3">Settled Claims</th>
              <th className="px-6 py-3">Pending Investigation</th>
              <th className="px-6 py-3">Disbursed Amount</th>
              <th className="px-6 py-3 text-right">Avg TAT</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              { zone: "Multan Zone (Active)", intake: "420", settled: "395", pending: "25", amount: "Rs 18.4M", tat: "11.4 days", status: "emerald" },
              { zone: "Lahore Central Zone", intake: "610", settled: "580", pending: "30", amount: "Rs 28.1M", tat: "10.2 days", status: "emerald" },
              { zone: "Karachi South Zone", intake: "530", settled: "480", pending: "50", amount: "Rs 22.8M", tat: "14.1 days", status: "amber" },
              { zone: "Peshawar Zone", intake: "280", settled: "240", pending: "40", amount: "Rs 11.2M", tat: "16.5 days", status: "rose" },
            ].map((row, i) => (
              <tr key={i} className="hover:bg-slate-50/80 transition">
                <td className="px-6 py-3.5 font-bold text-slate-800">{row.zone}</td>
                <td className="px-6 py-3.5 font-mono font-medium text-slate-700">{row.intake}</td>
                <td className="px-6 py-3.5 font-mono font-bold text-emerald-600">{row.settled}</td>
                <td className="px-6 py-3.5 font-mono font-bold text-amber-600">{row.pending}</td>
                <td className="px-6 py-3.5 font-bold text-slate-900">{row.amount}</td>
                <td className="px-6 py-3.5 text-right font-mono font-medium">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    row.status === "emerald" ? "bg-emerald-50 text-emerald-700" :
                    row.status === "amber" ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"
                  }`}>
                    {row.tat}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}