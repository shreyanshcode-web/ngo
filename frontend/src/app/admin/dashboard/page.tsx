"use client";

import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api";
import {
  Image,
  FileText,
  MessageSquare,
  Users,
} from "lucide-react";
import Link from "next/link";

interface Stats {
  galleryCount?: number;
  volunteerCount?: number;
  postCount?: number;
  contactCount?: number;
}

const statCards = [
  {
    label: "Gallery Items",
    key: "galleryCount" as const,
    icon: Image,
    color: "bg-forest/8 text-forest",
    link: "/admin/gallery",
  },
  {
    label: "Volunteers",
    key: "volunteerCount" as const,
    icon: Users,
    color: "bg-sand/30 text-charcoal",
    link: "/admin/volunteers",
  },
  {
    label: "Posts",
    key: "postCount" as const,
    icon: FileText,
    color: "bg-muted-orange/10 text-muted-orange",
    link: "/admin/gallery",
  },
  {
    label: "Messages",
    key: "contactCount" as const,
    icon: MessageSquare,
    color: "bg-earth/10 text-earth",
    link: "/admin/gallery",
  },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiGet<any[]>("/api/gallery").catch(() => []),
      apiGet<{ total: number }>("/api/posts?limit=1").catch(() => ({ total: 0 })),
      apiGet<{ count: number }>("/api/volunteer/count").catch(() => ({ count: 0 })),
    ])
      .then(([gallery, posts, volunteers]) => {
        setStats({
          galleryCount: gallery.length,
          postCount: posts.total || 0,
          volunteerCount: volunteers.count || 0,
        });
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-semibold text-charcoal">
          Dashboard
        </h1>
        <p className="text-sm text-warm-gray mt-1">
          Welcome to your admin panel.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {statCards.map((card) => {
          const Icon = card.icon;
          const value = stats[card.key];
          return (
            <Link
              key={card.key}
              href={card.link}
              className="rounded-2xl bg-white/60 border border-sand/30 p-6 hover:border-forest/20 hover:bg-white/80 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(45,90,61,0.06)]"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="font-display text-2xl font-bold text-charcoal">
                {loading ? (
                  <div className="w-8 h-6 bg-sand/30 rounded animate-pulse" />
                ) : (
                  value ?? 0
                )}
              </div>
              <div className="text-sm text-warm-gray mt-1">{card.label}</div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="mt-10">
        <h2 className="font-display text-lg font-semibold text-charcoal mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/admin/gallery"
            className="flex items-center gap-4 p-5 rounded-2xl bg-white/60 border border-sand/30 hover:border-forest/20 hover:bg-white/80 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-forest/8 flex items-center justify-center">
              <Image className="w-5 h-5 text-forest" />
            </div>
            <div>
              <div className="text-sm font-semibold text-charcoal">
                Manage Gallery
              </div>
              <div className="text-xs text-warm-gray">
                Add or remove images and videos
              </div>
            </div>
          </Link>

          <a
            href="/gallery"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 p-5 rounded-2xl bg-white/60 border border-sand/30 hover:border-forest/20 hover:bg-white/80 transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-muted-orange/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-muted-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-semibold text-charcoal">
                View Public Gallery
              </div>
              <div className="text-xs text-warm-gray">
                Open gallery page in new tab
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
