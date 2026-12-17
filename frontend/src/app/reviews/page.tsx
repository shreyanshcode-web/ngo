"use client";

import { useEffect, useState } from "react";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Review, ReviewCard } from "@/components/sections/testimonials";
import { apiUrl } from "@/lib/api";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetch(apiUrl("/api/reviews")).then((response) => response.ok ? response.json() : []).then(setReviews).catch(() => setReviews([])).finally(() => setLoading(false)); }, []);

  return <><Navbar /><main className="min-h-screen bg-cream px-5 pb-20 pt-32 sm:px-8"><div className="mx-auto max-w-7xl"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest">Community reviews</p><h1 className="mt-3 font-display text-4xl font-semibold text-charcoal md:text-5xl">All reviews</h1><p className="mt-4 max-w-2xl text-warm-gray">Experiences shared by the Triveni Sansthan community.</p>{loading ? <p className="mt-12 text-warm-gray">Loading reviews...</p> : reviews.length ? <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{reviews.map((review) => <ReviewCard key={review._id} review={review} />)}</div> : <p className="mt-12 rounded-2xl bg-white p-6 text-warm-gray">No reviews have been shared yet.</p>}</div></main><Footer /></>;
}
