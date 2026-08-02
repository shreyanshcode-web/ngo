"use client";

import { useEffect, useState } from "react";
import { apiGet, apiDelete } from "@/lib/api";
import {
  Users,
  Trash2,
  Loader2,
  ExternalLink,
  Mail,
  Phone,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface Volunteer {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  education: string;
  skills: string;
  availability: number;
  preferredAreas: string[];
  motivation: string;
  emergencyName: string;
  emergencyPhone: string;
  idProofType: string;
  idProofNumber: string;
  consent: boolean;
  createdAt: string;
}

export default function AdminVolunteers() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const fetchVolunteers = () => {
    setLoading(true);
    apiGet<Volunteer[]>("/api/volunteer")
      .then(setVolunteers)
      .catch(() => setVolunteers([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete volunteer "${name}"? This cannot be undone.`)) return;
    try {
      await apiDelete(`/api/volunteer/${id}`);
      setVolunteers((prev) => prev.filter((v) => v._id !== id));
    } catch (err: any) {
      alert("Failed to delete: " + err.message);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-semibold text-charcoal">
            Volunteer Applications
          </h1>
          <p className="text-sm text-warm-gray mt-1">
            Review and manage volunteer registrations
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-forest/8 text-forest text-sm font-medium">
          <Users className="w-4 h-4" />
          {volunteers.length} total
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-6 h-6 text-forest animate-spin" />
        </div>
      ) : volunteers.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-sand/20 flex items-center justify-center">
            <Users className="w-8 h-8 text-warm-gray/40" />
          </div>
          <p className="text-warm-gray text-sm">No volunteer applications yet.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {volunteers.map((v) => {
            const isExpanded = expandedId === v._id;
            return (
              <div
                key={v._id}
                className="rounded-2xl bg-white/60 border border-sand/30 overflow-hidden hover:border-forest/20 transition-all duration-300"
              >
                {/* Header Row */}
                <button
                  onClick={() => setExpandedId(isExpanded ? null : v._id)}
                  className="w-full flex items-center justify-between p-5 md:p-6 text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-forest/8 flex items-center justify-center shrink-0">
                      <span className="text-sm font-bold text-forest">
                        {v.fullName
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-charcoal">
                        {v.fullName}
                      </h3>
                      <div className="flex items-center gap-3 mt-0.5">
                        <span className="text-xs text-warm-gray flex items-center gap-1">
                          <Mail className="w-3 h-3" /> {v.email}
                        </span>
                        <span className="text-xs text-warm-gray flex items-center gap-1">
                          <Phone className="w-3 h-3" /> {v.phone}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] text-warm-gray bg-cream px-2.5 py-1 rounded-full">
                      {new Date(v.createdAt).toLocaleDateString("en-IN")}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-warm-gray" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-warm-gray" />
                    )}
                  </div>
                </button>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-5 md:px-6 pb-5 md:pb-6 border-t border-sand/20 pt-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Personal */}
                      <div>
                        <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3">
                          Personal
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-warm-gray">Gender</span>
                            <span className="text-charcoal">{v.gender}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-warm-gray">DOB</span>
                            <span className="text-charcoal">
                              {new Date(v.dateOfBirth).toLocaleDateString("en-IN")}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-warm-gray">Education</span>
                            <span className="text-charcoal">{v.education}</span>
                          </div>
                          {v.skills && (
                            <div className="flex justify-between">
                              <span className="text-warm-gray">Skills</span>
                              <span className="text-charcoal text-right max-w-[200px]">
                                {v.skills}
                              </span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span className="text-warm-gray">Availability</span>
                            <span className="text-charcoal font-medium">
                              {v.availability} hrs/week
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Address */}
                      <div>
                        <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3">
                          Address
                        </h4>
                        <p className="text-sm text-charcoal">
                          {v.address}
                          <br />
                          {v.city}, {v.state} - {v.pincode}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                      {/* Preferred Areas */}
                      <div>
                        <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3">
                          Preferred Areas
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {v.preferredAreas.map((area) => (
                            <span
                              key={area}
                              className="text-[10px] px-2 py-0.5 rounded-full bg-forest/8 text-forest font-medium"
                            >
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Emergency Contact */}
                      <div>
                        <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-3">
                          Emergency Contact
                        </h4>
                        <p className="text-sm text-charcoal">
                          {v.emergencyName}
                        </p>
                        <p className="text-sm text-warm-gray">{v.emergencyPhone}</p>
                      </div>
                    </div>

                    {/* Motivation */}
                    <div className="mt-6">
                      <h4 className="text-xs font-semibold text-charcoal uppercase tracking-wider mb-2">
                        Motivation
                      </h4>
                      <p className="text-sm text-warm-gray bg-cream rounded-xl p-4 leading-relaxed">
                        &ldquo;{v.motivation}&rdquo;
                      </p>
                    </div>

                    {/* ID Proof */}
                    <div className="mt-6 flex items-center gap-4 text-xs text-warm-gray">
                      <span>
                        <strong className="text-charcoal">ID Proof:</strong>{" "}
                        {v.idProofType}
                      </span>
                      <span>
                        <strong className="text-charcoal">Number:</strong>{" "}
                        {v.idProofNumber}
                      </span>
                    </div>

                    {/* Action */}
                    <div className="mt-6 flex gap-3 pt-4 border-t border-sand/20">
                      <a
                        href={`mailto:${v.email}`}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-forest/8 text-forest text-xs font-medium hover:bg-forest/15 transition-all"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Send Email
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      <button
                        onClick={() => handleDelete(v._id, v.fullName)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 text-red-500 text-xs font-medium hover:bg-red-100 transition-all ml-auto"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
