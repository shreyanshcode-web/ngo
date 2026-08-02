import mongoose, { Schema, Document } from 'mongoose'

export interface IGallery extends Document {
  type: 'image' | 'video'
  url: string
  publicId: string
  title: string
  caption?: string
  category: string
  tags: string[]
  youtubeVideoId?: string
}

const GallerySchema = new Schema<IGallery>(
  {
    type: { type: String, enum: ['image', 'video'], default: 'image', required: true },
    url: { type: String, required: true },
    publicId: { type: String, default: '' },
    title: { type: String, required: true },
    caption: { type: String, default: '' },
    category: { type: String, default: 'General' },
    tags: [{ type: String }],
    youtubeVideoId: { type: String, default: '' },
  },
  { timestamps: true }
)

export default mongoose.model<IGallery>('Gallery', GallerySchema)
