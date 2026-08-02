"use client";

import { motion } from "framer-motion";

interface GalleryVideoCardProps {
  youtubeVideoId: string;
  title: string;
  description?: string;
  index: number;
}

export function GalleryVideoCard({
  youtubeVideoId,
  title,
  description,
  index,
}: GalleryVideoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group rounded-2xl overflow-hidden bg-white/60 border border-sand/30 hover:border-forest/20 transition-all duration-500 hover:shadow-[0_8px_30px_rgba(45,90,61,0.08)]"
    >
      <div className="aspect-video overflow-hidden bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${youtubeVideoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        />
      </div>
      <div className="p-4 md:p-5">
        <h3 className="font-display text-base font-semibold text-charcoal group-hover:text-forest transition-colors duration-300">
          {title}
        </h3>
        {description && (
          <p className="text-sm text-warm-gray mt-1.5 leading-relaxed line-clamp-2">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );
}
