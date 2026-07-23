"use client";

export default function HelpPage() {
  return (
    <main className="flex-1 p-8 bg-slate-50 min-h-screen text-slate-800 font-sans">
      <div className="mb-6 pb-4 border-b border-slate-200">
        <h1 className="text-2xl font-bold text-slate-900">Help & Support Centre</h1>
        <p className="text-xs text-slate-500 font-semibold mt-0.5">Documentation for DCMS Operations</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-2">❓ How to Intimate a Claim?</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Navigate to <b>+ Entry</b>, fill out Policy Number, Deceased Name, and Sum Assured, then click submit to sync directly to PostgreSQL.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="text-sm font-bold text-slate-800 mb-2">🔍 Tracking & Inquiries</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Use the <b>Claim Tracking</b> section to check claim statuses like Intimated, NADRA Verification, or Inquiry Pending.
          </p>
        </div>
      </div>
    </main>
  );
}