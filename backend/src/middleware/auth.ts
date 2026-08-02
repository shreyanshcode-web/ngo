import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export interface AuthRequest extends Request {
  user?: any
}

export const protect = (req: AuthRequest, res: Response, next: NextFunction) => {
  let token = req.headers.authorization

  if (token && token.startsWith('Bearer ')) {
    try {
      token = token.split(' ')[1]
      const secret = process.env.JWT_SECRET || 'triveni_sansthan_jwt_secret_2026_secure_key'
      const decoded = jwt.verify(token, secret)
      req.user = decoded
      return next()
    } catch (error) {
      return res.status(401).json({ message: 'Not authorized, token failed' })
    }
  }

  return res.status(401).json({ message: 'Not authorized, no token provided' })
}
