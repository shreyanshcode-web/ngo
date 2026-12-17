"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { apiUrl } from "@/lib/api";

export interface Review {
  _id: string;
  name: string;
  location: string | null;
  rating: number;
  message: string;
  createdAt: string;
}

function Stars({ rating, interactive = false, onChange }: { rating: number; interactive?: boolean; onChange?: (rating: number) => void }) {
  return <div className="flex gap-1" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, index) => {
      const value = index + 1;
      return interactive ? <button key={value} type="button" onClick={() => onChange?.(value)} className="p-0.5" aria-label={`${value} star rating`}><Star className="w-5 h-5 text-muted-orange" fill={value <= rating ? "currentColor" : "none"} /></button> : <Star key={value} className="w-4 h-4 text-muted-orange" fill={value <= rating ? "currentColor" : "none"} />;
    })}
  </div>;
}

export function ReviewCard({ review }: { review: Review }) {
  return <article className="h-full rounded-3xl border border-sand/30 bg-white/60 p-7 shadow-sm">
    <Stars rating={review.rating} />
    <p className="mt-5 text-sm leading-relaxed text-charcoal-light">&ldquo;{review.message}&rdquo;</p>
    <div className="mt-6 border-t border-sand/20 pt-4">
      <p className="text-sm font-semibold text-charcoal">{review.name}</p>
      {review.location && <p className="text-xs text-warm-gray">{review.location}</p>}
    </div>
  </article>;
}

export function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { fetch(apiUrl("/api/reviews")).then((response) => response.ok ? response.json() : []).then(setReviews).catch(() => setReviews([])); }, []);

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true); setStatus("");
    try {
      const response = await fetch(apiUrl("/api/reviews"), { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, location, message, rating }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to save your review.");
      setReviews((current) => [data.review, ...current]);
      setName(""); setLocation(""); setMessage(""); setRating(5);
      setStatus("Thank you — your review is now live.");
    } catch (error) { setStatus(error instanceof Error ? error.message : "Unable to save your review."); }
    finally { setSubmitting(false); }
  }

  return <SectionWrapper id="testimonials" padding="lg" className="bg-white/40">
    <div className="mx-auto w-full max-w-7xl px-5 sm:px-6 md:px-8 lg:px-10">
      <SectionHeader label="Community reviews" title="Hear directly from our community" description="Reviews shared by people who have experienced Triveni Sansthan's work." />
      {reviews.length ? <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{reviews.slice(0, 6).map((review) => <ReviewCard key={review._id} review={review} />)}</div> : <p className="mt-10 rounded-2xl border border-sand/30 bg-white/60 p-6 text-sm text-warm-gray">Be the first to share your experience with Triveni Sansthan.</p>}
      <div className="mt-8 text-center"><Link href="/reviews" className="text-sm font-semibold text-forest underline-offset-4 hover:underline">See all reviews</Link></div>
      <motion.form initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={submitReview} className="mx-auto mt-16 max-w-2xl rounded-3xl border border-sand/30 bg-white p-6 shadow-sm md:p-8">
        <h3 className="font-display text-2xl font-semibold text-charcoal">Share your review</h3>
        <p className="mt-2 text-sm text-warm-gray">Your review will be visible publicly after you submit it.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <input required value={name} onChange={(event) => setName(event.target.value)} maxLength={80} placeholder="Your name" className="rounded-xl border border-sand/60 px-4 py-3 text-sm outline-none focus:border-forest" />
          <input value={location} onChange={(event) => setLocation(event.target.value)} maxLength={100} placeholder="City or location (optional)" className="rounded-xl border border-sand/60 px-4 py-3 text-sm outline-none focus:border-forest" />
        </div>
        <div className="mt-5"><p className="mb-2 text-sm font-medium text-charcoal">Your rating</p><Stars rating={rating} interactive onChange={setRating} /></div>
        <textarea required value={message} onChange={(event) => setMessage(event.target.value)} minLength={10} maxLength={1000} rows={5} placeholder="Tell others about your experience..." className="mt-5 w-full rounded-xl border border-sand/60 px-4 py-3 text-sm outline-none focus:border-forest" />
        {status && <p className="mt-3 text-sm text-forest" role="status">{status}</p>}
        <button disabled={submitting} className="mt-5 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-white transition-opacity disabled:opacity-60">{submitting ? "Submitting..." : "Submit review"}</button>
      </motion.form>
    </div>
  </SectionWrapper>;
}
