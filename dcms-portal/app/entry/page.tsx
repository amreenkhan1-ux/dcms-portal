"use client";

import { useState } from "react";

export default function DeathClaimEntryPage() {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // FULL ENTERPRISE FORM STATE
  const [formData, setFormData] = useState({
    // --- SECTION 1: POLICY & DECEASED DATA ---
    policyNumber: "",
    policyType: "Endowment Plan (03)",
    issuingBranch: "Multan Main Branch (Code 041)",
    sumAssured: "1,500,000",
    basicPremium: "45,000",
    dateOfCommencement: "2018-03-15",
    
    deceasedName: "",
    deceasedCNIC: "",
    deceasedAgeAtDeath: "",
    dateOfDeath: "",
    placeOfDeath: "Hospital",
    hospitalOrAddress: "",
    attendingDoctor: "",
    primaryCauseOfDeath: "Natural / Sudden Cardiac Arrest",
    deathCertRefNo: "",
    nadraFrcNo: "",
    intimationDate: new Date().toISOString().split("T")[0],

    // --- SECTION 2: CLAIMANT & BANKING DATA ---
    claimantName: "",
    claimantCNIC: "",
    cnicIssueDate: "",
    cnicExpiryDate: "",
    relationship: "Son",
    contactNumber: "",
    secondaryPhone: "",
    emailAddress: "",
    presentAddress: "",
    permanentAddress: "",
    postalCode: "60000",

    bankName: "Habib Bank Limited (HBL)",
    bankBranch: "Multan Cantt (Code 0419)",
    bankIBAN: "",
    accountTitle: "",
    swiftCode: "HABBPKKA",

    // --- SECTION 3: CHECKLIST & FIELD ALLOCATION ---
    docOriginalPolicyBond: true,
    docDeathCertUC: true,
    docHospitalCauseOfDeath: true,
    docNadraCnicVerification: true,
    docFrcCertificate: true,
    docBurialPermission: false,
    docClaimantCnicCopy: true,
    docBankHeaderCheque: true,

    investigationType: "Mandatory Early Death Inquiry",
    priorityLevel: "High Priority",
    assignedInspector: "Dr. Tariq Jameel (Chief Medical Officer)",
    zonalRemarks: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const target = e.target as HTMLInputElement;
      setFormData((prev) => ({ ...prev, [name]: target.checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep < 3) setCurrentStep((prev) => (prev + 1) as 1 | 2 | 3);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep((prev) => (prev - 1) as 1 | 2 | 3);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1200);
  };

  return (
    <main className="flex-1 p-8 bg-slate-50 min-h-screen text-slate-800 font-sans">
      {/* Top Header */}
      <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <span>State Life Operations</span>
            <span>/</span>
            <span className="text-slate-700 font-medium">DCMS Portal</span>
            <span>/</span>
            <span className="text-slate-900 font-bold">New Intimation Form</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">
            Death Claim Formal Registration & Audit Logging
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Full compliance registration portal for State Life Insurance Multan Zone.
          </p>
        </div>

        <span className="bg-slate-200 text-slate-700 text-[11px] font-mono px-3 py-1.5 rounded-md font-bold">
          Form Ref: SL-DCF-2026-ENTERPRISE
        </span>
      </div>

      {/* Success Notification */}
      {submitSuccess && (
        <div className="mb-6 p-5 bg-emerald-50 border border-emerald-300 rounded-xl text-emerald-900 flex justify-between items-center shadow-sm">
          <div>
            <h3 className="font-bold text-sm flex items-center gap-2">
              <span>✅</span> Death Claim Registered & Audit Logged Successfully!
            </h3>
            <p className="text-xs text-emerald-700 mt-1">
              Ref Ticket: <span className="font-mono font-bold">SL-MLT-2026-9041</span>. Assigned to {formData.assignedInspector}.
            </p>
          </div>
          <button
            onClick={() => {
              setSubmitSuccess(false);
              setCurrentStep(1);
            }}
            className="bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-emerald-800 transition"
          >
            + New Claim Intimation
          </button>
        </div>
      )}

      {/* Navigation Progress Bar */}
      <div className="grid grid-cols-3 bg-white border border-slate-200 rounded-xl mb-6 shadow-sm overflow-hidden text-xs font-bold text-center">
        <button
          onClick={() => setCurrentStep(1)}
          className={`py-3.5 px-4 border-b-2 transition flex items-center justify-center gap-2 ${
            currentStep === 1
              ? "border-emerald-600 bg-emerald-50/50 text-emerald-800"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px]">1</span>
          1. Policy & Deceased Particulars
        </button>

        <button
          onClick={() => setCurrentStep(2)}
          className={`py-3.5 px-4 border-b-2 transition flex items-center justify-center gap-2 ${
            currentStep === 2
              ? "border-emerald-600 bg-emerald-50/50 text-emerald-800"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px]">2</span>
          2. Beneficiary & Banking Channel
        </button>

        <button
          onClick={() => setCurrentStep(3)}
          className={`py-3.5 px-4 border-b-2 transition flex items-center justify-center gap-2 ${
            currentStep === 3
              ? "border-emerald-600 bg-emerald-50/50 text-emerald-800"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px]">3</span>
          3. Compliance Checklist & Allocation
        </button>
      </div>

      {/* STEP 1: POLICY & DECEASED DATA */}
      {currentStep === 1 && (
        <form onSubmit={handleNext} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              SECTION 1: POLICY CONTRACT & DECEASED PARTICULARS
            </h2>
            <span className="text-[10px] bg-slate-100 px-2.5 py-1 rounded font-bold text-slate-600">
              12 Fields Required
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs font-medium">
            <div>
              <label className="block text-slate-700 font-bold mb-1">Policy Number *</label>
              <input
                type="text"
                name="policyNumber"
                required
                placeholder="e.g. SL-9041284-01"
                value={formData.policyNumber}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono focus:outline-emerald-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Policy Plan / Type</label>
              <select
                name="policyType"
                value={formData.policyType}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              >
                <option value="Endowment Plan (03)">Endowment Plan (Table 03)</option>
                <option value="Shadaat Plan (12)">Shadaat Plan (Table 12)</option>
                <option value="Child Education Plan (08)">Child Education Plan (Table 08)</option>
                <option value="Whole Life Policy (01)">Whole Life Policy (Table 01)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Issuing Zonal Branch *</label>
              <input
                type="text"
                name="issuingBranch"
                value={formData.issuingBranch}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Sum Assured Amount (PKR) *</label>
              <input
                type="text"
                name="sumAssured"
                required
                value={formData.sumAssured}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-semibold focus:outline-emerald-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Basic Annual Premium (PKR)</label>
              <input
                type="text"
                name="basicPremium"
                value={formData.basicPremium}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Date of Commencement</label>
              <input
                type="date"
                name="dateOfCommencement"
                value={formData.dateOfCommencement}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Deceased Insured Name *</label>
              <input
                type="text"
                name="deceasedName"
                required
                placeholder="As per CNIC Record"
                value={formData.deceasedName}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-emerald-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Deceased CNIC Number *</label>
              <input
                type="text"
                name="deceasedCNIC"
                required
                placeholder="36302-XXXXXXX-X"
                value={formData.deceasedCNIC}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono focus:outline-emerald-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Age at Death</label>
              <input
                type="text"
                name="deceasedAgeAtDeath"
                placeholder="e.g. 52 Years"
                value={formData.deceasedAgeAtDeath}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Date of Death *</label>
              <input
                type="date"
                name="dateOfDeath"
                required
                value={formData.dateOfDeath}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Place of Death</label>
              <select
                name="placeOfDeath"
                value={formData.placeOfDeath}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              >
                <option value="Hospital">Hospital / Clinic</option>
                <option value="Residence">Residence Address</option>
                <option value="Workplace">Workplace / Field</option>
                <option value="In-Transit">In-Transit / Road Incident</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Primary Cause of Death *</label>
              <input
                type="text"
                name="primaryCauseOfDeath"
                required
                placeholder="e.g. Myocardial Infarction / Sudden Death"
                value={formData.primaryCauseOfDeath}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Union Council Death Cert No. *</label>
              <input
                type="text"
                name="deathCertRefNo"
                required
                placeholder="e.g. UC-78/2026-1049"
                value={formData.deathCertRefNo}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">NADRA FRC Reference No.</label>
              <input
                type="text"
                name="nadraFrcNo"
                placeholder="e.g. FRC-9041284"
                value={formData.nadraFrcNo}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Attending Doctor / Physician Name</label>
              <input
                type="text"
                name="attendingDoctor"
                placeholder="e.g. Dr. M. Arshad (PMC-89102)"
                value={formData.attendingDoctor}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100">
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-2.5 rounded-lg shadow-sm transition"
            >
              Next: Beneficiary & Banking Channel →
            </button>
          </div>
        </form>
      )}

      {/* STEP 2: BENEFICIARY & BANKING CHANNEL */}
      {currentStep === 2 && (
        <form onSubmit={handleNext} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              SECTION 2: LEGAL NOMINEE, CONTACT & BANK PAYMENT CHANNEL
            </h2>
            <span className="text-[10px] bg-slate-100 px-2.5 py-1 rounded font-bold text-slate-600">
              13 Fields Required
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs font-medium">
            <div>
              <label className="block text-slate-700 font-bold mb-1">Claimant Full Name *</label>
              <input
                type="text"
                name="claimantName"
                required
                placeholder="As per CNIC Record"
                value={formData.claimantName}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 focus:outline-emerald-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Claimant CNIC Number *</label>
              <input
                type="text"
                name="claimantCNIC"
                required
                placeholder="36302-XXXXXXX-X"
                value={formData.claimantCNIC}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono focus:outline-emerald-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Relationship with Deceased *</label>
              <select
                name="relationship"
                value={formData.relationship}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-bold text-emerald-800"
              >
                <option value="Son">Son</option>
                <option value="Wife">Wife / Widow</option>
                <option value="Daughter">Daughter</option>
                <option value="Father">Father</option>
                <option value="Mother">Mother</option>
                <option value="Brother">Brother</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">CNIC Issue Date</label>
              <input
                type="date"
                name="cnicIssueDate"
                value={formData.cnicIssueDate}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">CNIC Expiry Date</label>
              <input
                type="date"
                name="cnicExpiryDate"
                value={formData.cnicExpiryDate}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Primary Mobile Number *</label>
              <input
                type="text"
                name="contactNumber"
                required
                placeholder="0300-1234567"
                value={formData.contactNumber}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono focus:outline-emerald-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Secondary Mobile / Landline</label>
              <input
                type="text"
                name="secondaryPhone"
                placeholder="061-4567890"
                value={formData.secondaryPhone}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-700 font-bold mb-1">Present Residential Address *</label>
              <input
                type="text"
                name="presentAddress"
                required
                placeholder="House No., Street, Sector, Tehsil & District"
                value={formData.presentAddress}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Nominee Bank Name *</label>
              <select
                name="bankName"
                value={formData.bankName}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-semibold"
              >
                <option value="Habib Bank Limited (HBL)">Habib Bank Limited (HBL)</option>
                <option value="National Bank of Pakistan (NBP)">National Bank of Pakistan (NBP)</option>
                <option value="Meezan Bank Limited">Meezan Bank Limited</option>
                <option value="United Bank Limited (UBL)">United Bank Limited (UBL)</option>
                <option value="MCB Bank Limited">MCB Bank Limited</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Bank Branch & Code</label>
              <input
                type="text"
                name="bankBranch"
                value={formData.bankBranch}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Account Title *</label>
              <input
                type="text"
                name="accountTitle"
                required
                placeholder="Must match Claimant Name"
                value={formData.accountTitle}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-semibold"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-700 font-bold mb-1">Nominee Bank IBAN (24 Digits) *</label>
              <input
                type="text"
                name="bankIBAN"
                required
                placeholder="PK36HABB0001234567890123"
                value={formData.bankIBAN}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono font-bold text-sky-900 focus:outline-emerald-600"
              />
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Bank SWIFT / BIC Code</label>
              <input
                type="text"
                name="swiftCode"
                value={formData.swiftCode}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-mono"
              />
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleBack}
              className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs px-5 py-2.5 rounded-lg transition"
            >
              ← Back
            </button>
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-2.5 rounded-lg shadow-sm transition"
            >
              Next: Operational Checklist & Allocation →
            </button>
          </div>
        </form>
      )}

      {/* STEP 3: AUDIT CHECKLIST & ALLOCATION */}
      {currentStep === 3 && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              SECTION 3: MANDATORY DOCUMENT VERIFICATION & INSPECTOR ALLOCATION
            </h2>
            <span className="text-[10px] bg-slate-100 px-2.5 py-1 rounded font-bold text-slate-600">
              Final Approval Stage
            </span>
          </div>

          {/* Detailed Document Grid Checklist */}
          <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
            <h3 className="text-xs font-bold text-slate-900 border-b border-slate-200 pb-2">
              📋 Mandatory Claims Verification Audit Checklist
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <label className="flex items-center gap-3 p-2 bg-white rounded border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  name="docOriginalPolicyBond"
                  checked={formData.docOriginalPolicyBond}
                  onChange={handleChange}
                  className="w-4 h-4 accent-emerald-600 rounded"
                />
                <span>Original Policy Document & Bond Attached</span>
              </label>

              <label className="flex items-center gap-3 p-2 bg-white rounded border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  name="docDeathCertUC"
                  checked={formData.docDeathCertUC}
                  onChange={handleChange}
                  className="w-4 h-4 accent-emerald-600 rounded"
                />
                <span>Union Council Original Death Certificate</span>
              </label>

              <label className="flex items-center gap-3 p-2 bg-white rounded border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  name="docHospitalCauseOfDeath"
                  checked={formData.docHospitalCauseOfDeath}
                  onChange={handleChange}
                  className="w-4 h-4 accent-emerald-600 rounded"
                />
                <span>Attending Hospital / Cause of Death Slip</span>
              </label>

              <label className="flex items-center gap-3 p-2 bg-white rounded border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  name="docNadraCnicVerification"
                  checked={formData.docNadraCnicVerification}
                  onChange={handleChange}
                  className="w-4 h-4 accent-emerald-600 rounded"
                />
                <span>NADRA CNIC Verification / Deceased Cancellation</span>
              </label>

              <label className="flex items-center gap-3 p-2 bg-white rounded border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  name="docFrcCertificate"
                  checked={formData.docFrcCertificate}
                  onChange={handleChange}
                  className="w-4 h-4 accent-emerald-600 rounded"
                />
                <span>Family Registration Certificate (FRC) Verified</span>
              </label>

              <label className="flex items-center gap-3 p-2 bg-white rounded border border-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  name="docBankHeaderCheque"
                  checked={formData.docBankHeaderCheque}
                  onChange={handleChange}
                  className="w-4 h-4 accent-emerald-600 rounded"
                />
                <span>Attested Bank Account Maintenance Slip / Cheque Copy</span>
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs font-medium">
            <div>
              <label className="block text-slate-700 font-bold mb-1">Inquiry Trigger Reason</label>
              <select
                name="investigationType"
                value={formData.investigationType}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-semibold"
              >
                <option value="Mandatory Early Death Inquiry">Early Death Claim (&lt; 3 Years Policy Duration)</option>
                <option value="High Sum Assured Inquiry">High Sum Assured (&gt; 1.0 M PKR)</option>
                <option value="Random Quality Audit">Random Quality Control Audit</option>
                <option value="Standard Fast Track">Standard Fast Track Verification</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Assign Field Medical Officer *</label>
              <select
                name="assignedInspector"
                value={formData.assignedInspector}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-bold text-sky-900 focus:outline-emerald-600"
              >
                <option value="Dr. Tariq Jameel (Chief Medical Officer)">Dr. Tariq Jameel (Chief Medical Officer)</option>
                <option value="Inspector Malik Imran (Multan South Zone)">Inspector Malik Imran (Multan South Zone)</option>
                <option value="Inspector Zafar Iqbal (Vehari Branch)">Inspector Zafar Iqbal (Vehari Branch)</option>
                <option value="Unassigned (Queue)">Unassigned (Place in Pool)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Processing Priority</label>
              <select
                name="priorityLevel"
                value={formData.priorityLevel}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800 font-bold"
              >
                <option value="High Priority">High Priority (Urgent Field Visit Required)</option>
                <option value="Standard">Standard Priority (7-10 Days)</option>
                <option value="Fast Track">Fast Track Express (24-48 Hours)</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="block text-slate-700 font-bold mb-1">Zonal Intimation Remarks & Audit Notes</label>
              <textarea
                name="zonalRemarks"
                rows={3}
                placeholder="Add special instructions for field inspector or zonal manager approval..."
                value={formData.zonalRemarks}
                onChange={handleChange}
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-lg text-slate-800"
              />
            </div>
          </div>

          <div className="flex justify-between pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handleBack}
              className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs px-5 py-2.5 rounded-lg transition"
            >
              ← Back
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-400 text-white font-bold text-xs px-8 py-2.5 rounded-lg shadow-md transition flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="animate-spin text-sm">⏳</span>
                  <span>Submitting Entry...</span>
                </>
              ) : (
                <span>Submit to Node Backend ✓</span>
              )}
            </button>
          </div>
        </form>
      )}
    </main>
  );
}