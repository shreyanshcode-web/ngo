"use client";

import { motion } from "framer-motion";

interface GalleryImageCardProps {
  url: string;
  caption?: string;
  tags?: string[];
  index: number;
}

function getDriveThumb(url: string): string {
  if (url.includes("drive.google.com/uc?")) return url;
  const match = url.match(/\/file\/d\/([^/]+)/);
  if (match) return `https://drive.google.com/uc?export=view&id=${match[1]}`;
  return url;
}

export function GalleryImageCard({
  url,
  caption,
  tags,
  index,
}: GalleryImageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative rounded-2xl overflow-hidden bg-white/60 border border-sand/30 hover:border-forest/20 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(45,90,61,0.08)]"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={getDriveThumb(url)}
          alt={caption || "Gallery image"}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      {/* Overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Caption */}
      {caption && (
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <p className="text-sm font-medium text-white drop-shadow-sm">
            {caption}
          </p>
        </div>
      )}

      {/* Tags */}
      {tags && tags.length > 0 && (
        <div className="p-3 flex flex-wrap gap-1.5 absolute top-3 left-3">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded-full bg-white/80 backdrop-blur-sm text-charcoal font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
