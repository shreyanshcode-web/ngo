import { Request, Response, Router } from 'express'
import { getSupabase } from '../config/supabase'
import { protect } from '../middleware/auth'

const router = Router()
const toVolunteer = (row: Record<string, any>) => ({
  ...row, _id: row.id, fullName: row.full_name, dateOfBirth: row.date_of_birth,
  preferredAreas: row.preferred_areas, emergencyName: row.emergency_name,
  emergencyPhone: row.emergency_phone, idProofType: row.id_proof_type,
  idProofNumber: row.id_proof_number, createdAt: row.created_at, updatedAt: row.updated_at,
})

function isAgeValid(dateOfBirth: string) {
  const birthDate = new Date(dateOfBirth)
  const today = new Date()
  let age = today.getFullYear() - birthDate.getFullYear()
  const beforeBirthday = today.getMonth() < birthDate.getMonth() || (today.getMonth() === birthDate.getMonth() && today.getDate() < birthDate.getDate())
  if (beforeBirthday) age -= 1
  return age >= 16
}

router.post('/', async (req: Request, res: Response) => {
  const body = req.body
  if (!isAgeValid(body.dateOfBirth)) return res.status(400).json({ message: 'You must be at least 16 years old', field: 'dateOfBirth' })
  if (!/^[6-9]\d{9}$/.test(body.phone || '')) return res.status(400).json({ message: 'Please enter a valid 10-digit Indian mobile number', field: 'phone' })
  if (!/^[6-9]\d{9}$/.test(body.emergencyPhone || '')) return res.status(400).json({ message: 'Please enter a valid 10-digit Indian mobile number for emergency contact', field: 'emergencyPhone' })
  if (!/^\d{6}$/.test(body.pincode || '')) return res.status(400).json({ message: 'Please enter a valid 6-digit pincode', field: 'pincode' })

  try {
    const supabase = getSupabase()
    const { data: existing, error: existingError } = await supabase.from('volunteers').select('id').eq('email', body.email).maybeSingle()
    if (existingError) throw existingError
    if (existing) return res.status(400).json({ message: 'This email is already registered as a volunteer', field: 'email' })
    const { data, error } = await supabase.from('volunteers').insert({
      full_name: body.fullName, email: body.email, phone: body.phone, date_of_birth: body.dateOfBirth,
      gender: body.gender, address: body.address, city: body.city, state: body.state, pincode: body.pincode,
      education: body.education, skills: body.skills || '', availability: Number(body.availability),
      preferred_areas: body.preferredAreas || [], motivation: body.motivation, emergency_name: body.emergencyName,
      emergency_phone: body.emergencyPhone, id_proof_type: body.idProofType, id_proof_number: body.idProofNumber,
      consent: body.consent === true,
    }).select().single()
    if (error) throw error
    return res.status(201).json({ message: 'Thank you for registering! We will review your application and get back to you soon.', volunteer: { id: data.id, fullName: data.full_name, email: data.email } })
  } catch (error: any) {
    if (error.code === '23505') return res.status(400).json({ message: 'This email is already registered as a volunteer', field: 'email' })
    return res.status(500).json({ message: 'Error submitting volunteer application' })
  }
})

router.get('/', protect, async (_req, res) => {
  try {
    const { data, error } = await getSupabase().from('volunteers').select('*').order('created_at', { ascending: false })
    if (error) throw error
    return res.json((data || []).map(toVolunteer))
  } catch { return res.status(500).json({ message: 'Error fetching volunteers' }) }
})

router.get('/count', protect, async (_req, res) => {
  try {
    const { count, error } = await getSupabase().from('volunteers').select('*', { count: 'exact', head: true })
    if (error) throw error
    return res.json({ count: count || 0 })
  } catch { return res.status(500).json({ message: 'Error fetching count' }) }
})

router.delete('/:id', protect, async (req, res) => {
  try {
    const { error } = await getSupabase().from('volunteers').delete().eq('id', req.params.id)
    if (error) throw error
    return res.json({ message: 'Volunteer deleted' })
  } catch { return res.status(500).json({ message: 'Error deleting volunteer' }) }
})

export default router
