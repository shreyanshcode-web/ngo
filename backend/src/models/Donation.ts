import mongoose, { Schema, Document } from 'mongoose'

export interface IDonation extends Document {
  name: string
  email: string
  amount: number
  message?: string
}

const DonationSchema = new Schema<IDonation>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    amount: { type: Number, required: true },
    message: { type: String, default: '' },
  },
  { timestamps: true }
)

export default mongoose.model<IDonation>('Donation', DonationSchema)
