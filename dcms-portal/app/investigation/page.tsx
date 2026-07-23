"use client";

import { useState } from "react";

export default function InvestigationPage() {
  const [selectedCase, setSelectedCase] = useState("6080214225");
  const [riskLevel, setRiskLevel] = useState<"Low" | "Medium" | "High">("Medium");

  return (
    <main className="flex-1 p-8">
      {/* Top Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-xs text-slate-500 font-medium">
            Death Claims Management System / <span className="text-slate-800 font-semibold">Field Investigation</span>
          </p>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">
            Claims Investigation & Verification Desk
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs bg-amber-100 text-amber-800 px-3 py-1 rounded-full font-bold">
            Under Active Investigation
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Active Cases Under Investigation */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Assigned Inquiries (Multan Zone)
          </h3>
          <div className="space-y-2">
            {[
              {
                id: "6080214225",
                name: "MR MUHAMMAD AFZAL",
                type: "Early Claim (<2 Yrs)",
                officer: "Mazhar H.",
                status: "Pending Field Report",
              },
              {
                id: "6181111860",
                name: "IJAZ FAROOQ",
                type: "Accidental Death",
                officer: "Unassigned",
                status: "Awaiting Officer",
              },
            ].map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedCase(item.id)}
                className={`p-3 rounded-lg border text-xs cursor-pointer transition ${
                  selectedCase === item.id
                    ? "border-sky-500 bg-sky-50/50 shadow-sm"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="font-mono font-bold text-sky-700">#{item.id}</span>
                  <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">
                    {item.type}
                  </span>
                </div>
                <p className="font-bold text-slate-800">{item.name}</p>
                <div className="flex justify-between text-[11px] text-slate-500 mt-2">
                  <span>Inspector: {item.officer}</span>
                  <span className="text-amber-600 font-semibold">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Detailed Investigation File */}
        <div className="lg:col-span-2 space-y-6">
          {/* Section 1: Case Summary & Risk Meter */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-4">
              <div>
                <span className="text-xs font-mono font-bold text-sky-600">
                  POLICY #{selectedCase}
                </span>
                <h2 className="text-xl font-bold text-slate-900 mt-0.5">
                  MR MUHAMMAD AFZAL
                </h2>
                <p className="text-xs text-slate-500">
                  Claimant: Shahid Afzal (Son) • Intimation Date: 12 June 2026
                </p>
              </div>

              {/* Risk Level Assessment */}
              <div className="text-right">
                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">
                  Fraud Risk Meter
                </p>
                <div className="flex gap-1">
                  {(["Low", "Medium", "High"] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setRiskLevel(level)}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded ${
                        riskLevel === level
                          ? level === "Low"
                            ? "bg-emerald-600 text-white"
                            : level === "Medium"
                            ? "bg-amber-500 text-white"
                            : "bg-rose-600 text-white"
                          : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 2: Field Inspector Checklist */}
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-3">
              Field Verification Checks
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs mb-6">
              <label className="flex items-center gap-2.5 p-3 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-sky-600 rounded border-slate-300"
                />
                <div>
                  <p className="font-semibold text-slate-800">Hospital Verification</p>
                  <p className="text-[10px] text-slate-500">Confirm admission & death cause</p>
                </div>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-sky-600 rounded border-slate-300"
                />
                <div>
                  <p className="font-semibold text-slate-800">Neighbourhood Inquiry</p>
                  <p className="text-[10px] text-slate-500">2 Independent statements recorded</p>
                </div>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-sky-600 rounded border-slate-300"
                />
                <div>
                  <p className="font-semibold text-slate-800">Employer Record Check</p>
                  <p className="text-[10px] text-slate-500">Cross-check service leave record</p>
                </div>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-lg border border-slate-200 bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 text-sky-600 rounded border-slate-300"
                />
                <div>
                  <p className="font-semibold text-slate-800">NADRA Verisys</p>
                  <p className="text-[10px] text-slate-500">Family tree verification</p>
                </div>
              </label>
            </div>

            {/* Section 3: Field Inspector Findings & Remarks */}
            <div className="space-y-2 mb-6">
              <label className="block text-xs font-bold text-slate-800 uppercase">
                Field Inspector Observations / Investigation Remarks
              </label>
              <textarea
                rows={3}
                defaultValue="Field officer visited Nishtar Hospital Multan. Attending doctor verified the cause of death as Cardiac Arrest. Family CNIC records verified via NADRA system. Claim recommended for clearance subject to manager review."
                className="w-full p-3 text-xs border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-sky-500 text-slate-700"
              />
            </div>

            {/* Section 4: Final Decision Actions */}
            <div className="flex justify-between items-center pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => alert("Re-investigation ordered")}
                className="px-4 py-2 text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 rounded-lg hover:bg-rose-100 transition"
              >
                Flag for Deep Inquiry
              </button>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => alert("Investigation Rejected")}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition"
                >
                  Reject Claim
                </button>
                <button
                  type="button"
                  onClick={() => alert("Investigation Approved & Cleared")}
                  className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 rounded-lg hover:bg-emerald-700 shadow-sm transition"
                >
                  ✓ Approve Investigation Clearance
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}