"use client";

import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { BackToTop } from "@/components/ui/back-to-top";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionHeader } from "@/components/ui/section-header";
import { FilterChips } from "@/components/gallery/filter-chips";
import { GalleryImageCard } from "@/components/gallery/gallery-image-card";
import { GalleryVideoCard } from "@/components/gallery/gallery-video-card";
import { Image, Video, Loader2 } from "lucide-react";
import { apiUrl } from "@/lib/api";

interface GalleryItem {
  _id: string;
  type: "image" | "video";
  url: string;
  title: string;
  caption?: string;
  tags: string[];
  youtubeVideoId?: string;
}

type Tab = "all" | "image" | "video";

const categories = [
  { label: "All", value: "all" },
  { label: "Education", value: "Education" },
  { label: "Health", value: "Health" },
  { label: "Agriculture", value: "Agriculture" },
  { label: "Environment", value: "Environment" },
  { label: "Events", value: "Events" },
  { label: "Women Empowerment", value: "Women Empowerment" },
];

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("all");
  const [activeCategory, setActiveCategory] = useState("all");

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (activeTab !== "all") params.set("type", activeTab);
      if (activeCategory !== "all") params.set("category", activeCategory);

      const res = await fetch(apiUrl(`/api/gallery?${params.toString()}`));
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [activeTab, activeCategory]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const images = items.filter((i) => i.type === "image");
  const videos = items.filter((i) => i.type === "video");

  return (
    <main className="min-h-screen">
      <Navbar />

      <SectionWrapper id="gallery-page" padding="lg" className="bg-white/40 pt-28 md:pt-32">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-6 md:px-8 lg:px-10">
          <SectionHeader
            label="Gallery"
            title="Moments that define our mission"
            description="A glimpse into the communities we serve and the lives we touch every day."
          />

          {/* Filters */}
          <div className="mt-10 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
            {/* Type Toggle */}
            <div className="flex gap-2">
              {[
                { label: "All", value: "all" as const, icon: null },
                { label: "Images", value: "image" as const, icon: Image },
                { label: "Videos", value: "video" as const, icon: Video },
              ].map((tab) => (
                <button
                  key={tab.value}
                  onClick={() => setActiveTab(tab.value)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeTab === tab.value
                      ? "bg-forest text-white shadow-md shadow-forest/15"
                      : "bg-white/60 text-charcoal border border-sand/30 hover:border-forest/30"
                  }`}
                >
                  {tab.icon && <tab.icon className="w-3.5 h-3.5" />}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Chips */}
          <div className="mt-4">
            <FilterChips
              options={categories}
              selected={activeCategory}
              onChange={setActiveCategory}
            />
          </div>

          {/* Gallery Grid */}
          <div className="mt-10">
            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-6 h-6 text-forest animate-spin" />
              </div>
            ) : items.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-sand/20 flex items-center justify-center">
                  <Image className="w-8 h-8 text-warm-gray/40" />
                </div>
                <p className="text-warm-gray text-sm">
                  No items found in this category.
                </p>
              </div>
            ) : (
              <>
                {/* Images Grid */}
                {images.length > 0 && activeTab !== "video" && (
                  <div className="mb-12">
                    {activeTab === "all" && (
                      <motion.h3
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-display text-xl font-semibold text-charcoal mb-6 flex items-center gap-2"
                      >
                        <Image className="w-5 h-5 text-forest" />
                        Images
                      </motion.h3>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {images.map((item, i) => (
                        <GalleryImageCard
                          key={item._id}
                          url={item.url}
                          caption={item.caption}
                          tags={item.tags}
                          index={i}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Videos Grid */}
                {videos.length > 0 && activeTab !== "image" && (
                  <div>
                    {activeTab === "all" && (
                      <motion.h3
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-display text-xl font-semibold text-charcoal mb-6 flex items-center gap-2"
                      >
                        <Video className="w-5 h-5 text-forest" />
                        Videos
                      </motion.h3>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {videos.map((item, i) => (
                        <GalleryVideoCard
                          key={item._id}
                          youtubeVideoId={item.youtubeVideoId || ""}
                          title={item.title}
                          description={item.caption}
                          index={i}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </SectionWrapper>

      <Footer />
      <BackToTop />
    </main>
  );
}
