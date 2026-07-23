"use client";

import { useState } from "react";

export default function FIBPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    policyNo: "",
    deceasedName: "",
    nomineeName: "",
    nomineeCnic: "",
    monthlyAmount: "",
    tenureYears: "10",
    bankAccount: "",
  });

  const [fibRecords, setFibRecords] = useState([
    {
      claimNo: "FIB-MLT-2026-081",
      policyNo: "SL-9948210",
      deceasedName: "Muhammad Aslam",
      nomineeName: "Shagufta Parveen (Wife)",
      monthlyInstallment: "Rs. 25,000",
      totalTenure: "10 Years (120 Mos)",
      paidCount: "14 / 120",
      nextDueDate: "01 Aug 2026",
      status: "Active - Processing",
    },
    {
      claimNo: "FIB-MLT-2026-042",
      policyNo: "SL-8831045",
      deceasedName: "Tariq Mahmood",
      nomineeName: "Usman Tariq (Son)",
      monthlyInstallment: "Rs. 40,000",
      totalTenure: "15 Years (180 Mos)",
      paidCount: "36 / 180",
      nextDueDate: "05 Aug 2026",
      status: "Active - Scheduled",
    },
    {
      claimNo: "FIB-MLT-2025-119",
      policyNo: "SL-7712093",
      deceasedName: "Abdul Rasheed",
      nomineeName: "Bushra Bibi (Wife)",
      monthlyInstallment: "Rs. 18,500",
      totalTenure: "05 Years (60 Mos)",
      paidCount: "60 / 60",
      nextDueDate: "Completed",
      status: "Matured & Closed",
    },
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.policyNo || !formData.deceasedName) return;

    const newCase = {
      claimNo: `FIB-MLT-2026-0${fibRecords.length + 82}`,
      policyNo: formData.policyNo,
      deceasedName: formData.deceasedName,
      nomineeName: formData.nomineeName,
      monthlyInstallment: `Rs. ${formData.monthlyAmount}`,
      totalTenure: `${formData.tenureYears} Years (${Number(formData.tenureYears) * 12} Mos)`,
      paidCount: `0 / ${Number(formData.tenureYears) * 12}`,
      nextDueDate: "01 Aug 2026",
      status: "Active - Scheduled",
    };

    setFibRecords([newCase, ...fibRecords]);
    setIsModalOpen(false);
    setFormData({
      policyNo: "",
      deceasedName: "",
      nomineeName: "",
      nomineeCnic: "",
      monthlyAmount: "",
      tenureYears: "10",
      bankAccount: "",
    });
  };

  return (
    <main className="flex-1 p-8 bg-slate-50 min-h-screen text-slate-800 font-sans relative">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>State Life Operations</span>
            <span>/</span>
            <span className="text-slate-900 font-bold">FIB Portal</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">
            Family Income Benefit (FIB) Claims
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">
            Manage and track monthly FIB claim installments and annuity beneficiary disbursements
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs px-5 py-2.5 rounded-lg shadow-sm transition flex items-center gap-2"
        >
          <span>+ Register New FIB Case</span>
        </button>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase">Active FIB Cases</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">{fibRecords.length} Cases</p>
          <p className="text-[11px] text-emerald-600 font-semibold mt-1">Monthly Active Payments</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase">Monthly Total Payout</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1">Rs. 4.85 M</p>
          <p className="text-[11px] text-sky-600 font-semibold mt-1">Disbursed Every 1st of Month</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase">Pending Verification</p>
          <p className="text-2xl font-extrabold text-amber-600 mt-1">08 Claims</p>
          <p className="text-[11px] text-amber-600 font-semibold mt-1">Awaiting Life Certificate</p>
        </div>

        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-bold text-slate-400 uppercase">Matured FIBs</p>
          <p className="text-2xl font-extrabold text-slate-700 mt-1">29 Cases</p>
          <p className="text-[11px] text-slate-500 font-semibold mt-1">Full Tenure Completed</p>
        </div>
      </div>

      {/* Filter and Table Section */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Table Controls */}
        <div className="p-4 border-b border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <input
            type="text"
            placeholder="Search by Claim No, Policy No, or Beneficiary..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-96 p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-xs focus:outline-sky-600 font-medium"
          />

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Filter Status:</span>
            <select className="p-2 bg-slate-50 border border-slate-300 rounded-lg text-xs font-bold text-slate-700">
              <option>All Statuses</option>
              <option>Active - Scheduled</option>
              <option>Active - Processing</option>
              <option>Matured & Closed</option>
            </select>
          </div>
        </div>

        {/* Records Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 border-b border-slate-200 text-[11px] uppercase tracking-wider font-bold text-slate-600">
                <th className="p-3.5">FIB Claim Ref</th>
                <th className="p-3.5">Policy & Deceased</th>
                <th className="p-3.5">Beneficiary (Nominee)</th>
                <th className="p-3.5">Monthly Benefit</th>
                <th className="p-3.5">Installments</th>
                <th className="p-3.5">Next Due Date</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs font-medium">
              {fibRecords.map((item, index) => (
                <tr key={index} className="hover:bg-slate-50/80 transition">
                  <td className="p-3.5 font-mono font-bold text-sky-700">
                    {item.claimNo}
                  </td>
                  <td className="p-3.5">
                    <p className="font-bold text-slate-800">{item.deceasedName}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{item.policyNo}</p>
                  </td>
                  <td className="p-3.5 font-semibold text-slate-700">
                    {item.nomineeName}
                  </td>
                  <td className="p-3.5 font-bold text-emerald-700">
                    {item.monthlyInstallment}
                  </td>
                  <td className="p-3.5">
                    <p className="font-semibold text-slate-800">{item.paidCount}</p>
                    <p className="text-[10px] text-slate-400">{item.totalTenure}</p>
                  </td>
                  <td className="p-3.5 font-semibold text-slate-700">
                    {item.nextDueDate}
                  </td>
                  <td className="p-3.5">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        item.status.includes("Processing")
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : item.status.includes("Scheduled")
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-slate-100 text-slate-600 border border-slate-200"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="p-3.5 text-right">
                    <button className="text-xs text-sky-600 hover:text-sky-800 font-bold border border-sky-200 hover:border-sky-400 px-3 py-1 rounded bg-sky-50 transition">
                      Manage Voucher
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* REGISTRATION MODAL FORM */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden border border-slate-200 animate-in fade-in zoom-in duration-150">
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold">Register New FIB Case</h3>
                <p className="text-xs text-slate-400">State Life Multan Zone • Monthly Benefit Intimation</p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-white font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs font-medium">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    Policy Number *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SL-9041280"
                    value={formData.policyNo}
                    onChange={(e) => setFormData({ ...formData, policyNo: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono focus:outline-sky-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    Deceased Policyholder Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={formData.deceasedName}
                    onChange={(e) => setFormData({ ...formData, deceasedName: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-sky-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    Nominee (Beneficiary Name) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Shagufta Parveen (Wife)"
                    value={formData.nomineeName}
                    onChange={(e) => setFormData({ ...formData, nomineeName: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-sky-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    Nominee CNIC Number
                  </label>
                  <input
                    type="text"
                    placeholder="36302-XXXXXXX-X"
                    value={formData.nomineeCnic}
                    onChange={(e) => setFormData({ ...formData, nomineeCnic: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono focus:outline-sky-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    Monthly FIB Amount (PKR) *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="25000"
                    value={formData.monthlyAmount}
                    onChange={(e) => setFormData({ ...formData, monthlyAmount: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-bold focus:outline-sky-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    Tenure (Years)
                  </label>
                  <select
                    value={formData.tenureYears}
                    onChange={(e) => setFormData({ ...formData, tenureYears: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-medium focus:outline-sky-600"
                  >
                    <option value="5">05 Years (60 Months)</option>
                    <option value="10">10 Years (120 Months)</option>
                    <option value="15">15 Years (180 Months)</option>
                    <option value="20">20 Years (240 Months)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Nominee Bank IBAN / Account Details
                </label>
                <input
                  type="text"
                  placeholder="PK36 HABB 0001234567890102"
                  value={formData.bankAccount}
                  onChange={(e) => setFormData({ ...formData, bankAccount: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono focus:outline-sky-600"
                />
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-600 font-bold hover:bg-slate-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold shadow-sm transition"
                >
                  Save & Intimate FIB Case
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}