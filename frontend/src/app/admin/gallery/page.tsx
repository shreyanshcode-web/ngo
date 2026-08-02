"use client";

import { useEffect, useState, FormEvent } from "react";
import { apiGet, apiPost, apiDelete } from "@/lib/api";
import { Trash2, Plus, X, Image, Video, Loader2 } from "lucide-react";

interface GalleryItem {
  _id: string;
  type: "image" | "video";
  url: string;
  title: string;
  caption?: string;
  category: string;
  tags: string[];
  youtubeVideoId?: string;
  createdAt: string;
}

type Tab = "image" | "video";

export default function AdminGallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("image");
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  // Form state - Image
  const [imageUrl, setImageUrl] = useState("");
  const [imageCaption, setImageCaption] = useState("");
  const [imageTags, setImageTags] = useState("");
  const [imageCategory, setImageCategory] = useState("General");

  // Form state - Video
  const [videoUrl, setVideoUrl] = useState("");
  const [videoTitle, setVideoTitle] = useState("");
  const [videoDescription, setVideoDescription] = useState("");

  const fetchItems = () => {
    setLoading(true);
    apiGet<GalleryItem[]>(`/api/gallery?type=${activeTab}`)
      .then(setItems)
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchItems();
  }, [activeTab]);

  const resetForm = () => {
    setImageUrl("");
    setImageCaption("");
    setImageTags("");
    setImageCategory("General");
    setVideoUrl("");
    setVideoTitle("");
    setVideoDescription("");
    setError("");
    setShowForm(false);
  };

  const handleAddImage = async (e: FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim()) {
      setError("Please enter an image URL");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const tags = imageTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      await apiPost("/api/gallery", {
        type: "image",
        url: imageUrl.trim(),
        title: imageCaption.trim() || "Untitled",
        caption: imageCaption.trim(),
        category: imageCategory,
        tags,
      });

      resetForm();
      fetchItems();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddVideo = async (e: FormEvent) => {
    e.preventDefault();
    if (!videoUrl.trim()) {
      setError("Please enter a YouTube URL");
      return;
    }
    if (!videoTitle.trim()) {
      setError("Please enter a video title");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      await apiPost("/api/gallery", {
        type: "video",
        url: videoUrl.trim(),
        title: videoTitle.trim(),
        caption: videoDescription.trim(),
        category: "Videos",
        tags: [],
      });

      resetForm();
      fetchItems();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this item?")) return;

    try {
      await apiDelete(`/api/gallery/${id}`);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err: any) {
      alert("Failed to delete: " + err.message);
    }
  };

  // Extract Google Drive thumbnail URL for display
  const getDriveThumb = (url: string) => {
    // Already a converted drive URL
    if (url.includes("drive.google.com/uc?")) return url;
    // Try to extract ID and convert
    const match = url.match(/\/file\/d\/([^/]+)/);
    if (match) return `https://drive.google.com/uc?export=view&id=${match[1]}`;
    return url;
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-semibold text-charcoal">
            Gallery Management
          </h1>
          <p className="text-sm text-warm-gray mt-1">
            Add and manage images and videos
          </p>
        </div>
        <button
          onClick={() => (showForm ? resetForm() : setShowForm(true))}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
            showForm
              ? "bg-red-50 text-red-600 hover:bg-red-100"
              : "bg-forest text-white hover:bg-forest-dark"
          }`}
        >
          {showForm ? (
            <>
              <X className="w-4 h-4" /> Cancel
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" /> Add New
            </>
          )}
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="mb-8 rounded-2xl bg-white/60 border border-sand/30 p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          {/* Tab Toggle */}
          <div className="flex gap-2 mb-6">
            <button
              onClick={() => setActiveTab("image")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "image"
                  ? "bg-forest text-white"
                  : "bg-cream text-charcoal hover:bg-sand/30"
              }`}
            >
              <Image className="w-4 h-4" /> Image
            </button>
            <button
              onClick={() => setActiveTab("video")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === "video"
                  ? "bg-forest text-white"
                  : "bg-cream text-charcoal hover:bg-sand/30"
              }`}
            >
              <Video className="w-4 h-4" /> Video
            </button>
          </div>

          {error && (
            <p className="text-xs text-red-500 bg-red-50 rounded-xl px-4 py-2.5 mb-4">
              {error}
            </p>
          )}

          {activeTab === "image" && (
            <form onSubmit={handleAddImage} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1.5">
                  Google Drive Image URL *
                </label>
                <input
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://drive.google.com/file/d/..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/70 border border-sand/30 text-charcoal placeholder:text-warm-gray/60 focus:outline-none focus:border-forest/30 focus:ring-2 focus:ring-forest/10 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1.5">
                  Caption
                </label>
                <input
                  value={imageCaption}
                  onChange={(e) => setImageCaption(e.target.value)}
                  placeholder="Brief description of the image"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/70 border border-sand/30 text-charcoal placeholder:text-warm-gray/60 focus:outline-none focus:border-forest/30 focus:ring-2 focus:ring-forest/10 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1.5">
                    Tags (comma separated)
                  </label>
                  <input
                    value={imageTags}
                    onChange={(e) => setImageTags(e.target.value)}
                    placeholder="education, health, community"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/70 border border-sand/30 text-charcoal placeholder:text-warm-gray/60 focus:outline-none focus:border-forest/30 focus:ring-2 focus:ring-forest/10 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1.5">
                    Category
                  </label>
                  <select
                    value={imageCategory}
                    onChange={(e) => setImageCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/70 border border-sand/30 text-charcoal focus:outline-none focus:border-forest/30 focus:ring-2 focus:ring-forest/10 text-sm"
                  >
                    {["General", "Education", "Health", "Agriculture", "Environment", "Events", "Women Empowerment"].map(
                      (cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      )
                    )}
                  </select>
                </div>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest-dark transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
                Add Image
              </button>
            </form>
          )}

          {activeTab === "video" && (
            <form onSubmit={handleAddVideo} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1.5">
                  YouTube URL *
                </label>
                <input
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/70 border border-sand/30 text-charcoal placeholder:text-warm-gray/60 focus:outline-none focus:border-forest/30 focus:ring-2 focus:ring-forest/10 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1.5">
                  Video Title *
                </label>
                <input
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  placeholder="Title of the video"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/70 border border-sand/30 text-charcoal placeholder:text-warm-gray/60 focus:outline-none focus:border-forest/30 focus:ring-2 focus:ring-forest/10 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1.5">
                  Description
                </label>
                <textarea
                  value={videoDescription}
                  onChange={(e) => setVideoDescription(e.target.value)}
                  placeholder="Brief description of the video"
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/70 border border-sand/30 text-charcoal placeholder:text-warm-gray/60 focus:outline-none focus:border-forest/30 focus:ring-2 focus:ring-forest/10 text-sm resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-2.5 rounded-xl bg-forest text-white text-sm font-semibold hover:bg-forest-dark transition-all duration-300 disabled:opacity-50 flex items-center gap-2"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
                Add Video
              </button>
            </form>
          )}
        </div>
      )}

      {/* Tab Filter */}
      {!showForm && (
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab("image")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === "image"
                ? "bg-forest text-white"
                : "bg-white/60 text-charcoal border border-sand/30 hover:bg-sand/20"
            }`}
          >
            <Image className="w-4 h-4" /> Images
          </button>
          <button
            onClick={() => setActiveTab("video")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === "video"
                ? "bg-forest text-white"
                : "bg-white/60 text-charcoal border border-sand/30 hover:bg-sand/20"
            }`}
          >
            <Video className="w-4 h-4" /> Videos
          </button>
        </div>
      )}

      {/* Items Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-6 h-6 text-forest animate-spin" />
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-20">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-sand/20 flex items-center justify-center">
            {activeTab === "image" ? (
              <Image className="w-8 h-8 text-warm-gray/40" />
            ) : (
              <Video className="w-8 h-8 text-warm-gray/40" />
            )}
          </div>
          <p className="text-warm-gray text-sm">
            No {activeTab === "image" ? "images" : "videos"} yet.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-3 text-sm text-forest font-medium hover:underline"
          >
            Add your first {activeTab === "image" ? "image" : "video"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="group relative rounded-2xl overflow-hidden bg-white/60 border border-sand/30 hover:border-forest/20 transition-all duration-300"
            >
              {item.type === "image" ? (
                <>
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={getDriveThumb(item.url)}
                      alt={item.caption || item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    {item.caption && (
                      <p className="text-sm font-medium text-charcoal mb-1">
                        {item.caption}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags?.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] px-2 py-0.5 rounded-full bg-forest/8 text-forest font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-block mt-2 text-[10px] text-warm-gray bg-cream px-2 py-0.5 rounded-full">
                      {item.category}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <div className="aspect-video overflow-hidden bg-black">
                    {item.youtubeVideoId && (
                      <iframe
                        src={`https://www.youtube.com/embed/${item.youtubeVideoId}`}
                        title={item.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    )}
                  </div>
                  <div className="p-4">
                    <p className="text-sm font-semibold text-charcoal">
                      {item.title}
                    </p>
                    {item.caption && (
                      <p className="text-xs text-warm-gray mt-1 line-clamp-2">
                        {item.caption}
                      </p>
                    )}
                  </div>
                </>
              )}

              {/* Delete Button */}
              <button
                onClick={() => handleDelete(item._id)}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-50 hover:text-red-500 shadow-sm"
                aria-label="Delete"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
