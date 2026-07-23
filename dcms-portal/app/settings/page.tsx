"use client";

import { useState } from "react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<"operational" | "roles" | "notifications">("operational");
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState(false);

  // Form State for Operational Settings
  const [autoInquiryLimit, setAutoInquiryLimit] = useState("Rs. 500,000");
  const [zonalApprovalCap, setZonalApprovalCap] = useState("Rs. 2,500,000");
  const [processingMode, setProcessingMode] = useState("Standard Verification (NADRA + Field Inquiry)");
  const [assignedZone, setAssignedZone] = useState("Multan Zone");
  const [zonalCode, setZonalCode] = useState("MLT-ZONE-04");

  // State for Add Officer Modal
  const [isOfficerModalOpen, setIsOfficerModalOpen] = useState(false);
  const [officerForm, setOfficerForm] = useState({
    name: "",
    designation: "",
    role: "Intimator",
    empId: "",
    status: "Active",
  });

  // Dynamic Officers List
  const [officers, setOfficers] = useState([
    {
      name: "Muhammad Usman",
      designation: "Senior Intimation Officer",
      role: "Intimator",
      empId: "SL-EMP-40192",
      status: "Active",
    },
    {
      name: "Dr. Tariq Jameel",
      designation: "Chief Field Medical Examiner",
      role: "Investigator",
      empId: "SL-EMP-30911",
      status: "Active",
    },
    {
      name: "Shahid Afridi",
      designation: "Zonal Claims Head",
      role: "Approver (Admin)",
      empId: "SL-EMP-10024",
      status: "Active",
    },
  ]);

  // Save Preferences Handler
  const handleSavePreferences = () => {
    setIsSaving(true);
    setSaveMessage(false);

    // Simulate saving process
    setTimeout(() => {
      setIsSaving(false);
      setSaveMessage(true);

      // Hide success alert after 4 seconds
      setTimeout(() => {
        setSaveMessage(false);
      }, 4000);
    }, 800);
  };

  const handleAddOfficer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!officerForm.name || !officerForm.empId) return;

    setOfficers([officerForm, ...officers]);
    setIsOfficerModalOpen(false);
    setOfficerForm({
      name: "",
      designation: "",
      role: "Intimator",
      empId: "",
      status: "Active",
    });
  };

  return (
    <main className="flex-1 p-8 bg-slate-50 min-h-screen text-slate-800 font-sans relative">
      {/* SUCCESS MESSAGE BANNER */}
      {saveMessage && (
        <div className="mb-4 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center justify-between text-xs font-bold animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <span className="text-emerald-600 text-base">✅</span>
            <span>Zonal preferences and operational rules saved successfully!</span>
          </div>
          <button onClick={() => setSaveMessage(false)} className="text-emerald-600 hover:text-emerald-900">
            ✕
          </button>
        </div>
      )}

      {/* Top Header */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>State Life Operations</span>
            <span>/</span>
            <span className="text-slate-900 font-bold">System Settings</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">
            Zonal Operational Preferences
          </h1>
          <p className="text-xs text-slate-500 font-semibold mt-0.5">
            Configure claim approval limits, officer roles, and automated notification triggers
          </p>
        </div>

        <button
          onClick={handleSavePreferences}
          disabled={isSaving}
          className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold text-xs px-5 py-2.5 rounded-lg shadow-sm transition flex items-center gap-2"
        >
          {isSaving ? (
            <>
              <span className="animate-spin text-sm">⏳</span>
              <span>Saving...</span>
            </>
          ) : (
            <span>Save Preferences</span>
          )}
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-4 border-b border-slate-200 mb-6 text-xs font-bold">
        <button
          onClick={() => setActiveTab("operational")}
          className={`pb-3 px-3 border-b-2 transition flex items-center gap-1.5 ${
            activeTab === "operational"
              ? "border-sky-600 text-sky-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <span>📝</span> Claim Limits & Approval
        </button>
        <button
          onClick={() => setActiveTab("roles")}
          className={`pb-3 px-3 border-b-2 transition flex items-center gap-1.5 ${
            activeTab === "roles"
              ? "border-sky-600 text-sky-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <span>👥</span> User Access & Roles
        </button>
        <button
          onClick={() => setActiveTab("notifications")}
          className={`pb-3 px-3 border-b-2 transition flex items-center gap-1.5 ${
            activeTab === "notifications"
              ? "border-sky-600 text-sky-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <span>🔔</span> Alerts & Notifications
        </button>
      </div>

      {/* TAB 1: CLAIM LIMITS & APPROVAL */}
      {activeTab === "operational" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-in fade-in duration-200">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-1">
                Claim Approval & Investigation Thresholds
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Define sum-assured limits for mandatory field inquiry and zonal approval.
              </p>

              <div className="space-y-4 text-xs font-medium">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Auto-Investigation Limit (PKR)
                    </label>
                    <input
                      type="text"
                      value={autoInquiryLimit}
                      onChange={(e) => setAutoInquiryLimit(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-semibold focus:outline-sky-600"
                    />
                    <p className="text-[10px] text-slate-400 mt-1">
                      Claims above this amount automatically require inquiry.
                    </p>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-bold mb-1">
                      Zonal Manager Approval Cap
                    </label>
                    <input
                      type="text"
                      value={zonalApprovalCap}
                      onChange={(e) => setZonalApprovalCap(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-semibold focus:outline-sky-600"
                    />
                    <p className="text-[10px] text-slate-400 mt-1">
                      Higher amounts require Principal Office sign-off.
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    Default Claim Processing Mode
                  </label>
                  <select
                    value={processingMode}
                    onChange={(e) => setProcessingMode(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-medium"
                  >
                    <option>Standard Verification (NADRA + Field Inquiry)</option>
                    <option>Fast Track (Early Death Claims Excluded)</option>
                    <option>Strict Audit Mode (All Claims Under Inquiry)</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
              <h3 className="text-sm font-bold text-slate-900 mb-1">
                Zone & Branch Identity
              </h3>
              <p className="text-xs text-slate-500 mb-4">
                Zonal details printed on official claim vouchers and reports.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-medium">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    Assigned Zone
                  </label>
                  <input
                    type="text"
                    value={assignedZone}
                    onChange={(e) => setAssignedZone(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-semibold"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    Zonal Code
                  </label>
                  <input
                    type="text"
                    value={zonalCode}
                    onChange={(e) => setZonalCode(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono font-semibold"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Portal Access Roles
              </h4>

              <div className="space-y-2 text-xs">
                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-slate-800">Claim Intimator</p>
                    <p className="text-[10px] text-slate-500">Entry & Document Upload</p>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Active
                  </span>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-slate-800">Field Inspector</p>
                    <p className="text-[10px] text-slate-500">Inquiry & Report Submission</p>
                  </div>
                  <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                    Active
                  </span>
                </div>

                <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex justify-between items-center">
                  <div>
                    <p className="font-bold text-slate-800">Zonal Approver</p>
                    <p className="text-[10px] text-slate-500">Final Decision & Payment</p>
                  </div>
                  <span className="text-[10px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded">
                    Admin
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-sky-50 p-4 rounded-xl border border-sky-200 text-sky-900 text-xs">
              <p className="font-bold mb-1">ℹ️ Zonal Policy Rules</p>
              <p className="text-[11px] text-sky-800 leading-relaxed">
                Operational rules apply instantly across all claim intimations registered within Multan Zone.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: USER ACCESS & ROLES */}
      {activeTab === "roles" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">
                  Zonal Officer Permissions Management
                </h3>
                <p className="text-xs text-slate-500">
                  Manage access matrix for State Life Multan Zone personnel
                </p>
              </div>
              <button
                onClick={() => setIsOfficerModalOpen(true)}
                className="bg-sky-700 hover:bg-sky-800 text-white font-bold text-xs px-4 py-2 rounded-lg shadow-sm transition"
              >
                + Add New Officer
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-[11px] uppercase text-slate-600 font-bold border-b border-slate-200">
                    <th className="p-3">Officer Name</th>
                    <th className="p-3">Designation</th>
                    <th className="p-3">Role Type</th>
                    <th className="p-3">Employee ID</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-xs font-medium">
                  {officers.map((item, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition">
                      <td className="p-3 font-bold text-slate-800">{item.name}</td>
                      <td className="p-3 text-slate-600">{item.designation}</td>
                      <td className="p-3">
                        <span
                          className={`font-bold px-2 py-0.5 rounded text-[10px] ${
                            item.role.includes("Approver")
                              ? "bg-purple-50 text-purple-700"
                              : item.role.includes("Investigator")
                              ? "bg-amber-50 text-amber-700"
                              : "bg-blue-50 text-blue-700"
                          }`}
                        >
                          {item.role}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-slate-500">{item.empId}</td>
                      <td className="p-3">
                        <span className="text-emerald-600 font-bold">{item.status}</span>
                      </td>
                      <td className="p-3 text-right">
                        <button className="text-sky-600 font-bold hover:underline">Edit Role</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ALERTS & NOTIFICATIONS */}
      {activeTab === "notifications" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in duration-200">
          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Automated SMS Alerts (Nominee / Beneficiary)
            </h3>

            <div className="space-y-3 text-xs">
              <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer">
                <div>
                  <p className="font-bold text-slate-800">Claim Registration SMS</p>
                  <p className="text-[10px] text-slate-500">Send instant tracking code to nominee upon claim intimation.</p>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-sky-600" />
              </label>

              <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer">
                <div>
                  <p className="font-bold text-slate-800">Investigation Visit Alert</p>
                  <p className="text-[10px] text-slate-500">Notify nominee 24h prior to Field Inspector team visit.</p>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-sky-600" />
              </label>

              <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer">
                <div>
                  <p className="font-bold text-slate-800">Payment Voucher Dispatched</p>
                  <p className="text-[10px] text-slate-500">Send SMS when cheque/pay order is generated by Zonal office.</p>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-sky-600" />
              </label>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Internal Escalation & Email Triggers
            </h3>

            <div className="space-y-3 text-xs">
              <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer">
                <div>
                  <p className="font-bold text-slate-800">Overdue Investigation Alert</p>
                  <p className="text-[10px] text-slate-500">Email Zonal Head if inquiry report is delayed by 7+ days.</p>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-sky-600" />
              </label>

              <label className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 cursor-pointer">
                <div>
                  <p className="font-bold text-slate-800">High-Value Claim Notification</p>
                  <p className="text-[10px] text-slate-500">Alert Principal Office for claims exceeding PKR 5.0 Million.</p>
                </div>
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-sky-600" />
              </label>
            </div>
          </div>
        </div>
      )}

      {/* ADD NEW OFFICER MODAL FORM */}
      {isOfficerModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-slate-200 animate-in fade-in zoom-in duration-150">
            {/* Modal Header */}
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold">Register New State Life Officer</h3>
                <p className="text-xs text-slate-400">Multan Zonal Portal Access Provisioning</p>
              </div>
              <button
                onClick={() => setIsOfficerModalOpen(false)}
                className="text-slate-400 hover:text-white font-bold text-lg"
              >
                ✕
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleAddOfficer} className="p-6 space-y-4 text-xs font-medium">
              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Officer Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Asad Mahmood"
                  value={officerForm.name}
                  onChange={(e) => setOfficerForm({ ...officerForm, name: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-sky-600"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    Designation *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Assistant Manager Operations"
                    value={officerForm.designation}
                    onChange={(e) => setOfficerForm({ ...officerForm, designation: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-sky-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">
                    Employee ID Code *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. SL-EMP-50811"
                    value={officerForm.empId}
                    onChange={(e) => setOfficerForm({ ...officerForm, empId: e.target.value })}
                    className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono focus:outline-sky-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-700 font-bold mb-1">
                  Portal Access Role *
                </label>
                <select
                  value={officerForm.role}
                  onChange={(e) => setOfficerForm({ ...officerForm, role: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-medium focus:outline-sky-600"
                >
                  <option value="Intimator">Claim Intimator (Entry & Uploads)</option>
                  <option value="Investigator">Field Investigator (Inquiry Reports)</option>
                  <option value="Approver (Admin)">Zonal Approver (Decision Authority)</option>
                </select>
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setIsOfficerModalOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded-lg text-slate-600 font-bold hover:bg-slate-100 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-sky-700 hover:bg-sky-800 text-white rounded-lg font-bold shadow-sm transition"
                >
                  Grant System Access
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}