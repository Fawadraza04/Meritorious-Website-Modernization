import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  User,
  BookOpen,
  FileText,
  Send,
  AlertCircle,
} from "lucide-react";
import SEO from "../components/SEO";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const steps = [
  { label: "Personal Info", icon: User },
  { label: "Academic Details", icon: BookOpen },
  { label: "Documents", icon: FileText },
  { label: "Submit", icon: Send },
];

const gradeOptions = [
  "Nursery",
  "KG",
  "Grade 1",
  "Grade 2",
  "Grade 3",
  "Grade 4",
  "Grade 5",
  "Grade 6",
  "Grade 7",
  "Grade 8",
  "O-Level I",
  "O-Level II",
  "AS-Level",
  "A2-Level",
];

const campusOptions = [
  "Lahore",
  "Islamabad",
  "Faisalabad",
  "Multan",
  "Sangla Hill",
  "Abu Dhabi",
  "Dubai",
];

/* ─── Form field components defined OUTSIDE main component to prevent focus loss ─── */
function InputField({
  label,
  field,
  type = "text",
  placeholder,
  required,
  value,
  error,
  onChange,
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(field, e.target.value)}
        placeholder={placeholder}
        className={`w-full px-4 py-3 rounded-xl border ${error ? "border-red-400 bg-red-50" : "border-navy-200"} focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all text-sm`}
      />
      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" /> {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  label,
  field,
  options,
  required,
  value,
  error,
  onChange,
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-navy-700 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(field, e.target.value)}
        className={`w-full px-4 py-3 rounded-xl border ${error ? "border-red-400 bg-red-50" : "border-navy-200"} focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all text-sm bg-white`}
      >
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" /> {error}
        </p>
      )}
    </div>
  );
}

export default function Admissions() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState("");
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    studentName: "",
    dob: "",
    gender: "",
    parentName: "",
    email: "",
    phone: "",
    address: "",
    grade: "",
    campus: "",
    previousSchool: "",
    percentage: "",
    extracurricular: "",
    medicalConditions: "",
    agreeTerms: false,
  });

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateStep = () => {
    const newErrors = {};
    if (step === 0) {
      if (!form.studentName.trim())
        newErrors.studentName = "Student name is required";
      if (!form.dob) newErrors.dob = "Date of birth is required";
      if (!form.gender) newErrors.gender = "Please select gender";
      if (!form.parentName.trim())
        newErrors.parentName = "Parent name is required";
      if (!form.email.trim()) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(form.email))
        newErrors.email = "Invalid email";
      if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    } else if (step === 1) {
      if (!form.grade) newErrors.grade = "Please select a grade";
      if (!form.campus) newErrors.campus = "Please select a campus";
    } else if (step === 3) {
      if (!form.agreeTerms) newErrors.agreeTerms = "You must agree to terms";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) setStep((prev) => Math.min(prev + 1, steps.length - 1));
  };
  const prevStep = () => setStep((prev) => Math.max(prev - 1, 0));
  const handleSubmit = () => {
    if (validateStep()) {
      setRefId(
        "MHS-" + Math.random().toString(36).substring(2, 8).toUpperCase(),
      );
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <>
        <SEO title="Application Submitted" />
        <section className="min-h-screen flex items-center justify-center bg-navy-50 pt-32">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-3xl p-12 shadow-xl text-center max-w-md mx-4"
          >
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-navy-900 font-heading mb-3">
              Application Submitted!
            </h2>
            <p className="text-navy-500 mb-6">
              Thank you, {form.parentName}. Your application for{" "}
              {form.studentName} to {form.campus} campus ({form.grade}) has been
              received. We'll contact you at {form.email} within 3 business
              days.
            </p>
            <p className="text-sm text-navy-400">
              Application Reference: {refId}
            </p>
          </motion.div>
        </section>
      </>
    );
  }

  return (
    <>
      <SEO
        title="Admissions"
        description="Apply for admissions at Meritorious High Schools. Multi-step application form for 2026-27."
      />

      {/* Hero */}
      <section className="relative pt-40 pb-20 bg-linear-to-br from-navy-950 via-navy-900 to-navy-800">
        <div className="container-custom relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="max-w-3xl"
          >
            <span className="text-gold-400 font-semibold text-sm uppercase tracking-wider">
              Admissions 2026-27
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-white font-heading mt-3 mb-6">
              Begin Your Journey
            </h1>
            <p className="text-lg text-navy-200">
              Complete the application form below. Admissions are on a rolling
              basis — apply early to secure your seat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="section-padding bg-navy-50">
        <div className="container-custom max-w-3xl">
          {/* Step Indicator */}
          <div className="flex items-center justify-between mb-12">
            {steps.map((s, i) => (
              <div key={s.label} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      i < step
                        ? "bg-green-500 text-white"
                        : i === step
                          ? "bg-gold-500 text-navy-900"
                          : "bg-navy-200 text-navy-500"
                    }`}
                  >
                    {i < step ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <s.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span
                    className={`text-xs mt-2 font-medium hidden sm:block ${i <= step ? "text-navy-900" : "text-navy-400"}`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`h-0.5 w-12 sm:w-20 md:w-28 mx-2 transition-colors ${i < step ? "bg-green-500" : "bg-navy-200"}`}
                  ></div>
                )}
              </div>
            ))}
          </div>

          {/* Form Card */}
          <motion.div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 border border-navy-100">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                {step === 0 && (
                  <div className="space-y-5">
                    <h3 className="text-xl font-bold text-navy-900 font-heading mb-6">
                      Personal Information
                    </h3>
                    <InputField
                      label="Student Full Name"
                      field="studentName"
                      placeholder="e.g., Muhammad Ali"
                      required
                      value={form.studentName}
                      error={errors.studentName}
                      onChange={updateField}
                    />
                    <div className="grid sm:grid-cols-2 gap-5">
                      <InputField
                        label="Date of Birth"
                        field="dob"
                        type="date"
                        required
                        value={form.dob}
                        error={errors.dob}
                        onChange={updateField}
                      />
                      <SelectField
                        label="Gender"
                        field="gender"
                        options={["Male", "Female"]}
                        required
                        value={form.gender}
                        error={errors.gender}
                        onChange={updateField}
                      />
                    </div>
                    <InputField
                      label="Parent/Guardian Name"
                      field="parentName"
                      placeholder="e.g., Mr. Ahmed Khan"
                      required
                      value={form.parentName}
                      error={errors.parentName}
                      onChange={updateField}
                    />
                    <div className="grid sm:grid-cols-2 gap-5">
                      <InputField
                        label="Email Address"
                        field="email"
                        type="email"
                        placeholder="parent@example.com"
                        required
                        value={form.email}
                        error={errors.email}
                        onChange={updateField}
                      />
                      <InputField
                        label="Phone Number"
                        field="phone"
                        type="tel"
                        placeholder="+92-300-1234567"
                        required
                        value={form.phone}
                        error={errors.phone}
                        onChange={updateField}
                      />
                    </div>
                    <InputField
                      label="Home Address"
                      field="address"
                      placeholder="Full address"
                      value={form.address}
                      error={errors.address}
                      onChange={updateField}
                    />
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-5">
                    <h3 className="text-xl font-bold text-navy-900 font-heading mb-6">
                      Academic Details
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-5">
                      <SelectField
                        label="Applying for Grade"
                        field="grade"
                        options={gradeOptions}
                        required
                        value={form.grade}
                        error={errors.grade}
                        onChange={updateField}
                      />
                      <SelectField
                        label="Preferred Campus"
                        field="campus"
                        options={campusOptions}
                        required
                        value={form.campus}
                        error={errors.campus}
                        onChange={updateField}
                      />
                    </div>
                    <InputField
                      label="Previous School Name"
                      field="previousSchool"
                      placeholder="Current or last school attended"
                      value={form.previousSchool}
                      error={errors.previousSchool}
                      onChange={updateField}
                    />
                    <InputField
                      label="Last Exam Percentage/Grade"
                      field="percentage"
                      placeholder="e.g., 85% or A*"
                      value={form.percentage}
                      error={errors.percentage}
                      onChange={updateField}
                    />
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        Extracurricular Activities
                      </label>
                      <textarea
                        value={form.extracurricular}
                        onChange={(e) =>
                          updateField("extracurricular", e.target.value)
                        }
                        placeholder="Sports, arts, clubs, competitions..."
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all text-sm resize-none"
                      />
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-5">
                    <h3 className="text-xl font-bold text-navy-900 font-heading mb-6">
                      Supporting Information
                    </h3>
                    <div className="bg-navy-50 rounded-xl p-6 border border-navy-100">
                      <h4 className="font-semibold text-navy-900 mb-3">
                        Required Documents
                      </h4>
                      <p className="text-sm text-navy-500 mb-4">
                        Please have the following documents ready. You'll be
                        asked to submit them after initial screening:
                      </p>
                      <ul className="space-y-2">
                        {[
                          "Birth Certificate / B-Form",
                          "Previous School Report Card",
                          "Character Certificate",
                          "Passport-size Photographs (4)",
                          "Parent CNIC Copies",
                        ].map((doc) => (
                          <li
                            key={doc}
                            className="flex items-center gap-2 text-sm text-navy-700"
                          >
                            <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                            {doc}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        Medical Conditions (if any)
                      </label>
                      <textarea
                        value={form.medicalConditions}
                        onChange={(e) =>
                          updateField("medicalConditions", e.target.value)
                        }
                        placeholder="Any allergies, conditions, or special needs..."
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-gold-500 focus:ring-2 focus:ring-gold-200 outline-none transition-all text-sm resize-none"
                      />
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold text-navy-900 font-heading mb-6">
                      Review & Submit
                    </h3>
                    <div className="bg-navy-50 rounded-xl p-6 border border-navy-100 space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-navy-500">Student:</span>{" "}
                          <strong className="text-navy-900">
                            {form.studentName || "—"}
                          </strong>
                        </div>
                        <div>
                          <span className="text-navy-500">DOB:</span>{" "}
                          <strong className="text-navy-900">
                            {form.dob || "—"}
                          </strong>
                        </div>
                        <div>
                          <span className="text-navy-500">Parent:</span>{" "}
                          <strong className="text-navy-900">
                            {form.parentName || "—"}
                          </strong>
                        </div>
                        <div>
                          <span className="text-navy-500">Email:</span>{" "}
                          <strong className="text-navy-900">
                            {form.email || "—"}
                          </strong>
                        </div>
                        <div>
                          <span className="text-navy-500">Phone:</span>{" "}
                          <strong className="text-navy-900">
                            {form.phone || "—"}
                          </strong>
                        </div>
                        <div>
                          <span className="text-navy-500">Grade:</span>{" "}
                          <strong className="text-navy-900">
                            {form.grade || "—"}
                          </strong>
                        </div>
                        <div>
                          <span className="text-navy-500">Campus:</span>{" "}
                          <strong className="text-navy-900">
                            {form.campus || "—"}
                          </strong>
                        </div>
                        <div>
                          <span className="text-navy-500">
                            Previous School:
                          </span>{" "}
                          <strong className="text-navy-900">
                            {form.previousSchool || "—"}
                          </strong>
                        </div>
                      </div>
                    </div>
                    <label
                      className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                        form.agreeTerms
                          ? "border-green-400 bg-green-50"
                          : errors.agreeTerms
                            ? "border-red-400 bg-red-50"
                            : "border-navy-200"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={form.agreeTerms}
                        onChange={(e) =>
                          updateField("agreeTerms", e.target.checked)
                        }
                        className="mt-0.5 w-4 h-4 accent-gold-500"
                      />
                      <span className="text-sm text-navy-700">
                        I confirm that the information provided is accurate. I
                        agree to the school's admission policies and terms.
                      </span>
                    </label>
                    {errors.agreeTerms && (
                      <p className="text-red-500 text-xs flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.agreeTerms}
                      </p>
                    )}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-10 pt-6 border-t border-navy-100">
              {step > 0 ? (
                <button
                  onClick={prevStep}
                  className="btn-outline text-sm px-6 py-3"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </button>
              ) : (
                <div />
              )}
              {step < steps.length - 1 ? (
                <button
                  onClick={nextStep}
                  className="btn-gold text-sm px-6 py-3"
                >
                  Next <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="btn-primary text-sm px-8 py-3"
                >
                  Submit Application <Send className="w-4 h-4 ml-2" />
                </button>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
