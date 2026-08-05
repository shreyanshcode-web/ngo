import { Request, Response, NextFunction } from 'express'
import { getSupabase } from '../config/supabase'

export interface AuthRequest extends Request {
  user?: any
}

export const protect = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authorization = req.headers.authorization

  if (!authorization?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Not authorized, no token provided' })
  }

  try {
    const token = authorization.slice('Bearer '.length)
    const supabase = getSupabase()
    const { data: authData, error: authError } = await supabase.auth.getUser(token)

    if (authError || !authData.user) {
      return res.status(401).json({ message: 'Not authorized, token failed' })
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', authData.user.id)
      .maybeSingle()

    if (profileError || profile?.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' })
    }

    req.user = { id: authData.user.id, email: authData.user.email, role: 'admin' }
    return next()
  } catch {
    return res.status(500).json({ message: 'Authentication service unavailable' })
  }
}
