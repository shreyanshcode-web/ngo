"use client";

import { useState, FormEvent, ChangeEvent } from "react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/ui/back-to-top";
import { CheckCircle, AlertCircle, ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { apiUrl } from "@/lib/api";

const INDIAN_STATES = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur",
  "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

const WORKING_SECTORS = [
  "Agriculture", "Animal Husbandry, Dairying & Fisheries", "Art & Culture",
  "Biotechnology", "Children", "Civic Issues", "Dalit Upliftment",
  "Differently Abled", "Disaster Management", "Drinking Water",
  "Education & Literacy", "Aged/Elderly", "Environment & Forests",
  "Food Processing", "Health & Family Welfare", "HIV/AIDS", "Housing",
  "Human Rights", "Information & Communication Technology",
  "Labour & Employment", "Land Resources", "Legal Awareness & Aid",
  "Micro Finance (SHGs)", "Micro Small & Medium Enterprises",
  "Minority Issues", "New & Renewable Energy", "Nutrition",
  "Panchayati Raj", "Prisoner's Issues", "Right to Information & Advocacy",
  "Rural Development & Poverty Alleviation", "Science & Technology",
  "Scientific & Industrial Research", "Sports", "Tourism",
  "Urban Development & Poverty Alleviation", "Vocational Training",
  "Water Resources", "Women's Development & Empowerment", "Youth Affairs",
];

const ID_PROOF_TYPES = [
  "Aadhaar Card", "PAN Card", "Voter ID", "Driving License",
  "Passport", "College ID", "Other",
];

interface FormErrors {
  [key: string]: string;
}

function validateForm(data: Record<string, any>): FormErrors {
  const errors: FormErrors = {};

  if (!data.fullName || data.fullName.trim().length < 2)
    errors.fullName = "Full name must be at least 2 characters";

  if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email))
    errors.email = "Please enter a valid email address";

  if (!data.phone || !/^[6-9]\d{9}$/.test(data.phone))
    errors.phone = "Enter a valid 10-digit Indian mobile number";

  if (!data.dateOfBirth) {
    errors.dateOfBirth = "Date of birth is required";
  } else {
    const dob = new Date(data.dateOfBirth);
    const today = new Date();
    const age = today.getFullYear() - dob.getFullYear();
    const mDiff = today.getMonth() - dob.getMonth();
    const effectiveAge =
      mDiff < 0 || (mDiff === 0 && today.getDate() < dob.getDate())
        ? age - 1
        : age;
    if (effectiveAge < 16) errors.dateOfBirth = "You must be at least 16 years old";
  }

  if (!data.gender) errors.gender = "Please select your gender";

  if (!data.address || data.address.trim().length < 5)
    errors.address = "Please enter your full address";

  if (!data.city || data.city.trim().length < 2)
    errors.city = "Please enter your city";

  if (!data.state) errors.state = "Please select your state";

  if (!data.pincode || !/^\d{6}$/.test(data.pincode))
    errors.pincode = "Enter a valid 6-digit pincode";

  if (!data.education || data.education.trim().length < 2)
    errors.education = "Please enter your highest qualification";

  if (!data.availability || data.availability < 1 || data.availability > 168)
    errors.availability = "Enter hours per week (1-168)";

  if (!data.preferredAreas || data.preferredAreas.length === 0)
    errors.preferredAreas = "Select at least one area";

  if (!data.motivation || data.motivation.trim().length < 20)
    errors.motivation = "Tell us more (at least 20 characters)";

  if (!data.emergencyName || data.emergencyName.trim().length < 2)
    errors.emergencyName = "Enter emergency contact name";

  if (!data.emergencyPhone || !/^[6-9]\d{9}$/.test(data.emergencyPhone))
    errors.emergencyPhone = "Enter a valid 10-digit mobile number";

  if (!data.idProofType) errors.idProofType = "Select ID proof type";

  if (!data.idProofNumber || data.idProofNumber.trim().length < 4)
    errors.idProofNumber = "Enter a valid ID proof number";

  if (!data.consent) errors.consent = "You must agree to the terms";

  return errors;
}

export default function VolunteerPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    education: "",
    skills: "",
    availability: "",
    preferredAreas: [] as string[],
    motivation: "",
    emergencyName: "",
    emergencyPhone: "",
    idProofType: "",
    idProofNumber: "",
    consent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked =
      type === "checkbox" ? (e as ChangeEvent<HTMLInputElement>).target.checked : undefined;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleAreaToggle = (sector: string) => {
    setFormData((prev) => {
      const areas = prev.preferredAreas.includes(sector)
        ? prev.preferredAreas.filter((a) => a !== sector)
        : [...prev.preferredAreas, sector];
      return { ...prev, preferredAreas: areas };
    });
    if (errors.preferredAreas) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.preferredAreas;
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError("");

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);

    try {
      const res = await fetch(apiUrl("/api/volunteer"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.fields && Array.isArray(data.fields)) {
          const fieldErrors: FormErrors = {};
          data.fields.forEach((f: any) => {
            fieldErrors[f.field] = f.message;
          });
          setErrors(fieldErrors);
        } else {
          setServerError(data.message || "Something went wrong");
        }
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen">
        <Navbar />
        <section className="min-h-[80vh] flex items-center justify-center px-5">
          <div className="max-w-lg mx-auto text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-forest/10 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-forest" />
            </div>
            <h1 className="font-display text-3xl font-semibold text-charcoal mb-4">
              Application Received!
            </h1>
            <p className="text-warm-gray leading-relaxed mb-6">
              Thank you for registering as a volunteer with Triveni Sansthan.
              Our team will review your application and get back to you soon.
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest-dark transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Home
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  const inputClass = (field: string) =>
    `w-full px-4 py-2.5 rounded-xl bg-white/70 border text-sm transition-all duration-200 focus:outline-none focus:ring-2 ${
      errors[field]
        ? "border-red-300 focus:border-red-400 focus:ring-red/10 text-red-600"
        : "border-sand/30 text-charcoal focus:border-forest/30 focus:ring-forest/10"
    } placeholder:text-warm-gray/60`;

  const labelClass = "block text-xs font-semibold text-charcoal mb-1.5";

  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="pt-28 md:pt-32 pb-20 bg-white/40">
        <div className="max-w-3xl mx-auto px-5 sm:px-6 md:px-8">
          {/* Header */}
          <div className="text-center mb-10">
            <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-muted-orange mb-4">
              Join Us
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-charcoal leading-[1.15] tracking-tight">
              Volunteer Registration
            </h1>
            <p className="mt-3 text-warm-gray leading-relaxed max-w-xl mx-auto">
              Fill out the form below to join Triveni Sansthan as a volunteer.
              All fields marked with * are required.
            </p>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-white/60 backdrop-blur-sm rounded-3xl border border-sand/30 p-6 md:p-8 lg:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.04)]"
          >
            {serverError && (
              <div className="mb-6 flex items-start gap-3 p-4 rounded-2xl bg-red-50 border border-red-100">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <p className="text-sm text-red-600">{serverError}</p>
              </div>
            )}

            {/* Personal Information */}
            <fieldset className="mb-8">
              <legend className="font-display text-lg font-semibold text-charcoal mb-5 pb-3 border-b border-sand/20 w-full">
                Personal Information
              </legend>

              <div className="space-y-4">
                <div>
                  <label htmlFor="fullName" className={labelClass}>
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className={inputClass("fullName")}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={inputClass("email")}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClass}>
                      Phone *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      maxLength={10}
                      className={inputClass("phone")}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-500 mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="dateOfBirth" className={labelClass}>
                      Date of Birth *
                    </label>
                    <input
                      id="dateOfBirth"
                      name="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={handleChange}
                      className={inputClass("dateOfBirth")}
                    />
                    {errors.dateOfBirth && (
                      <p className="text-xs text-red-500 mt-1">
                        {errors.dateOfBirth}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="gender" className={labelClass}>
                      Gender *
                    </label>
                    <select
                      id="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className={inputClass("gender")}
                    >
                      <option value="">Select gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                    </select>
                    {errors.gender && (
                      <p className="text-xs text-red-500 mt-1">{errors.gender}</p>
                    )}
                  </div>
                </div>
              </div>
            </fieldset>

            {/* Address */}
            <fieldset className="mb-8">
              <legend className="font-display text-lg font-semibold text-charcoal mb-5 pb-3 border-b border-sand/20 w-full">
                Address
              </legend>

              <div className="space-y-4">
                <div>
                  <label htmlFor="address" className={labelClass}>
                    Address *
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Street, locality, landmark"
                    rows={2}
                    className={`${inputClass("address")} resize-none`}
                  />
                  {errors.address && (
                    <p className="text-xs text-red-500 mt-1">{errors.address}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="city" className={labelClass}>
                      City *
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="City"
                      className={inputClass("city")}
                    />
                    {errors.city && (
                      <p className="text-xs text-red-500 mt-1">{errors.city}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="state" className={labelClass}>
                      State *
                    </label>
                    <select
                      id="state"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className={inputClass("state")}
                    >
                      <option value="">Select state</option>
                      {INDIAN_STATES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    {errors.state && (
                      <p className="text-xs text-red-500 mt-1">{errors.state}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="pincode" className={labelClass}>
                      Pincode *
                    </label>
                    <input
                      id="pincode"
                      name="pincode"
                      type="text"
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="6-digit pincode"
                      maxLength={6}
                      className={inputClass("pincode")}
                    />
                    {errors.pincode && (
                      <p className="text-xs text-red-500 mt-1">{errors.pincode}</p>
                    )}
                  </div>
                </div>
              </div>
            </fieldset>

            {/* Qualifications & Skills */}
            <fieldset className="mb-8">
              <legend className="font-display text-lg font-semibold text-charcoal mb-5 pb-3 border-b border-sand/20 w-full">
                Qualifications &amp; Skills
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="education" className={labelClass}>
                    Highest Education *
                  </label>
                  <input
                    id="education"
                    name="education"
                    type="text"
                    value={formData.education}
                    onChange={handleChange}
                    placeholder="e.g. Bachelors in Science"
                    className={inputClass("education")}
                  />
                  {errors.education && (
                    <p className="text-xs text-red-500 mt-1">{errors.education}</p>
                  )}
                </div>
                <div>
                  <label htmlFor="skills" className={labelClass}>
                    Skills (optional)
                  </label>
                  <input
                    id="skills"
                    name="skills"
                    type="text"
                    value={formData.skills}
                    onChange={handleChange}
                    placeholder="e.g. Teaching, Photography, First Aid"
                    className={inputClass("skills")}
                  />
                </div>
              </div>
            </fieldset>

            {/* Availability & Areas */}
            <fieldset className="mb-8">
              <legend className="font-display text-lg font-semibold text-charcoal mb-5 pb-3 border-b border-sand/20 w-full">
                Volunteering Details
              </legend>

              <div className="space-y-4">
                <div>
                  <label htmlFor="availability" className={labelClass}>
                    Availability (hours per week) *
                  </label>
                  <input
                    id="availability"
                    name="availability"
                    type="number"
                    min={1}
                    max={168}
                    value={formData.availability}
                    onChange={handleChange}
                    placeholder="e.g. 10"
                    className={`${inputClass("availability")} max-w-[200px]`}
                  />
                  {errors.availability && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.availability}
                    </p>
                  )}
                </div>

                <div>
                  <p className={labelClass}>Preferred Areas *</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-2 max-h-64 overflow-y-auto p-1">
                    {WORKING_SECTORS.map((sector) => {
                      const selected = formData.preferredAreas.includes(sector);
                      return (
                        <button
                          key={sector}
                          type="button"
                          onClick={() => handleAreaToggle(sector)}
                          className={`text-left text-xs px-3 py-2 rounded-xl border transition-all duration-200 ${
                            selected
                              ? "bg-forest text-white border-forest"
                              : "bg-white/60 text-charcoal border-sand/30 hover:border-forest/30"
                          }`}
                        >
                          {sector}
                        </button>
                      );
                    })}
                  </div>
                  {errors.preferredAreas && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.preferredAreas}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="motivation" className={labelClass}>
                    Why do you want to volunteer with us? *
                  </label>
                  <textarea
                    id="motivation"
                    name="motivation"
                    value={formData.motivation}
                    onChange={handleChange}
                    placeholder="Tell us what inspired you to apply and how you'd like to contribute..."
                    rows={4}
                    className={`${inputClass("motivation")} resize-none`}
                  />
                  {errors.motivation && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.motivation}
                    </p>
                  )}
                  <p className="text-[10px] text-warm-gray mt-1 text-right">
                    {formData.motivation.length} / 20 min
                  </p>
                </div>
              </div>
            </fieldset>

            {/* Emergency Contact */}
            <fieldset className="mb-8">
              <legend className="font-display text-lg font-semibold text-charcoal mb-5 pb-3 border-b border-sand/20 w-full">
                Emergency Contact
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="emergencyName" className={labelClass}>
                    Emergency Contact Name *
                  </label>
                  <input
                    id="emergencyName"
                    name="emergencyName"
                    type="text"
                    value={formData.emergencyName}
                    onChange={handleChange}
                    placeholder="Full name"
                    className={inputClass("emergencyName")}
                  />
                  {errors.emergencyName && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.emergencyName}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="emergencyPhone" className={labelClass}>
                    Emergency Contact Phone *
                  </label>
                  <input
                    id="emergencyPhone"
                    name="emergencyPhone"
                    type="tel"
                    value={formData.emergencyPhone}
                    onChange={handleChange}
                    placeholder="9876543210"
                    maxLength={10}
                    className={inputClass("emergencyPhone")}
                  />
                  {errors.emergencyPhone && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.emergencyPhone}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            {/* ID Proof */}
            <fieldset className="mb-8">
              <legend className="font-display text-lg font-semibold text-charcoal mb-5 pb-3 border-b border-sand/20 w-full">
                Identity Proof
              </legend>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="idProofType" className={labelClass}>
                    ID Proof Type *
                  </label>
                  <select
                    id="idProofType"
                    name="idProofType"
                    value={formData.idProofType}
                    onChange={handleChange}
                    className={inputClass("idProofType")}
                  >
                    <option value="">Select ID proof</option>
                    {ID_PROOF_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.idProofType && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.idProofType}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="idProofNumber" className={labelClass}>
                    ID Proof Number *
                  </label>
                  <input
                    id="idProofNumber"
                    name="idProofNumber"
                    type="text"
                    value={formData.idProofNumber}
                    onChange={handleChange}
                    placeholder="ID number"
                    className={inputClass("idProofNumber")}
                  />
                  {errors.idProofNumber && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.idProofNumber}
                    </p>
                  )}
                </div>
              </div>
            </fieldset>

            {/* Consent */}
            <div className="mb-8">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="consent"
                  checked={formData.consent}
                  onChange={handleChange}
                  className="mt-1 w-4 h-4 rounded border-sand/30 text-forest focus:ring-forest/30 accent-forest"
                />
                <span className="text-sm text-warm-gray leading-relaxed">
                  I confirm that the information provided above is true and
                  accurate. I agree to abide by the rules and regulations of
                  Triveni Sansthan and consent to the use of my data for
                  volunteer coordination purposes. *
                </span>
              </label>
              {errors.consent && (
                <p className="text-xs text-red-500 mt-2 ml-7">{errors.consent}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 rounded-xl bg-forest hover:bg-forest-dark text-white text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-forest/15"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                "Submit Application"
              )}
            </button>

            <p className="mt-4 text-[11px] text-warm-gray text-center">
              Your information will be kept confidential and used only for
              volunteer coordination.
            </p>
          </form>
        </div>
      </section>

      <Footer />
      <BackToTop />
    </main>
  );
}
