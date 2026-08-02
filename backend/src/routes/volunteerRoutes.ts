import { Router, Request, Response } from 'express'
import Volunteer from '../models/Volunteer'
import { protect } from '../middleware/auth'

const router = Router()

// Helper: validate age 16+
function isAgeValid(dob: string): { valid: boolean; message?: string } {
  const birthDate = new Date(dob)
  const today = new Date()
  const age = today.getFullYear() - birthDate.getFullYear()
  const monthDiff = today.getMonth() - birthDate.getMonth()
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    if (age - 1 < 16) return { valid: false, message: 'You must be at least 16 years old' }
  } else {
    if (age < 16) return { valid: false, message: 'You must be at least 16 years old' }
  }
  return { valid: true }
}

// POST /api/volunteer - Submit volunteer registration (Public)
router.post('/', async (req: Request, res: Response) => {
  try {
    const {
      fullName,
      email,
      phone,
      dateOfBirth,
      gender,
      address,
      city,
      state,
      pincode,
      education,
      skills,
      availability,
      preferredAreas,
      motivation,
      emergencyName,
      emergencyPhone,
      idProofType,
      idProofNumber,
      consent,
    } = req.body

    // Age validation
    if (dateOfBirth) {
      const ageCheck = isAgeValid(dateOfBirth)
      if (!ageCheck.valid) {
        return res.status(400).json({
          message: ageCheck.message,
          field: 'dateOfBirth',
        })
      }
    }

    // Phone number format validation
    const phoneRegex = /^[6-9]\d{9}$/
    if (phone && !phoneRegex.test(phone)) {
      return res.status(400).json({
        message: 'Please enter a valid 10-digit Indian mobile number',
        field: 'phone',
      })
    }
    if (emergencyPhone && !phoneRegex.test(emergencyPhone)) {
      return res.status(400).json({
        message: 'Please enter a valid 10-digit Indian mobile number for emergency contact',
        field: 'emergencyPhone',
      })
    }

    // Pincode validation
    if (pincode && !/^\d{6}$/.test(pincode)) {
      return res.status(400).json({
        message: 'Please enter a valid 6-digit pincode',
        field: 'pincode',
      })
    }

    // Check for duplicate email
    const existing = await Volunteer.findOne({ email }).catch(() => null)
    if (existing) {
      return res.status(400).json({
        message: 'This email is already registered as a volunteer',
        field: 'email',
      })
    }

    const newVolunteer = new Volunteer({
      fullName,
      email,
      phone,
      dateOfBirth,
      gender,
      address,
      city,
      state,
      pincode,
      education,
      skills: skills || '',
      availability: Number(availability),
      preferredAreas: preferredAreas || [],
      motivation,
      emergencyName,
      emergencyPhone,
      idProofType,
      idProofNumber,
      consent: consent === true,
    })

    const saved = await newVolunteer.save()

    return res.status(201).json({
      message:
        'Thank you for registering! We will review your application and get back to you soon.',
      volunteer: {
        id: saved._id,
        fullName: saved.fullName,
        email: saved.email,
      },
    })
  } catch (err: any) {
    // Mongoose validation error
    if (err.name === 'ValidationError') {
      const fields = Object.keys(err.errors).map((key) => ({
        field: key,
        message: err.errors[key].message,
      }))
      return res.status(400).json({ message: 'Validation failed', fields })
    }
    return res.status(500).json({ message: 'Error submitting volunteer application' })
  }
})

// GET /api/volunteer - List all volunteers (Protected)
router.get('/', protect, async (req: Request, res: Response) => {
  try {
    const volunteers = await Volunteer.find()
      .sort({ createdAt: -1 })
      .catch(() => [])
    return res.json(volunteers)
  } catch (err) {
    return res.status(500).json({ message: 'Error fetching volunteers' })
  }
})

// GET /api/volunteer/count - Get total count (Protected)
router.get('/count', protect, async (req: Request, res: Response) => {
  try {
    const count = await Volunteer.countDocuments().catch(() => 0)
    return res.json({ count })
  } catch (err) {
    return res.status(500).json({ message: 'Error fetching count' })
  }
})

// DELETE /api/volunteer/:id - Delete volunteer (Protected)
router.delete('/:id', protect, async (req: Request, res: Response) => {
  try {
    await Volunteer.findByIdAndDelete(req.params.id)
    return res.json({ message: 'Volunteer deleted' })
  } catch (err) {
    return res.status(500).json({ message: 'Error deleting volunteer' })
  }
})

export default router
