import mongoose, { Schema, Document } from 'mongoose'

export interface IVolunteer extends Document {
  fullName: string
  email: string
  phone: string
  dateOfBirth: Date
  gender: 'Male' | 'Female' | 'Other' | 'Prefer not to say'
  address: string
  city: string
  state: string
  pincode: string
  education: string
  skills: string
  availability: number
  preferredAreas: string[]
  motivation: string
  emergencyName: string
  emergencyPhone: string
  idProofType: string
  idProofNumber: string
  consent: boolean
}

const VolunteerSchema = new Schema<IVolunteer>(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      match: [/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number'],
    },
    dateOfBirth: {
      type: Date,
      required: [true, 'Date of birth is required'],
    },
    gender: {
      type: String,
      enum: ['Male', 'Female', 'Other', 'Prefer not to say'],
      required: [true, 'Gender is required'],
    },
    address: {
      type: String,
      required: [true, 'Address is required'],
      trim: true,
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true,
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
    },
    pincode: {
      type: String,
      required: [true, 'Pincode is required'],
      match: [/^\d{6}$/, 'Please enter a valid 6-digit pincode'],
    },
    education: {
      type: String,
      required: [true, 'Education is required'],
      trim: true,
    },
    skills: {
      type: String,
      default: '',
      trim: true,
    },
    availability: {
      type: Number,
      required: [true, 'Availability is required'],
      min: [1, 'Availability must be at least 1 hour/week'],
      max: [168, 'Availability cannot exceed 168 hours/week'],
    },
    preferredAreas: {
      type: [String],
      required: [true, 'At least one preferred area must be selected'],
      validate: {
        validator: (v: string[]) => v.length > 0,
        message: 'Select at least one preferred area',
      },
    },
    motivation: {
      type: String,
      required: [true, 'Tell us why you want to volunteer'],
      trim: true,
      minlength: [20, 'Tell us a bit more (min 20 characters)'],
    },
    emergencyName: {
      type: String,
      required: [true, 'Emergency contact name is required'],
      trim: true,
    },
    emergencyPhone: {
      type: String,
      required: [true, 'Emergency contact phone is required'],
      match: [/^[6-9]\d{9}$/, 'Please enter a valid 10-digit Indian mobile number'],
    },
    idProofType: {
      type: String,
      required: [true, 'ID proof type is required'],
    },
    idProofNumber: {
      type: String,
      required: [true, 'ID proof number is required'],
      trim: true,
    },
    consent: {
      type: Boolean,
      required: [true, 'You must agree to the terms'],
      validate: {
        validator: (v: boolean) => v === true,
        message: 'You must consent to proceed',
      },
    },
  },
  { timestamps: true }
)

export default mongoose.model<IVolunteer>('Volunteer', VolunteerSchema)
