// Authentication middleware
import { Request, Response, NextFunction } from 'express';

/**
 * Verify Firebase Auth token
 */
export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  // TODO: Backend implements
  // 1. Extract Bearer token from header
  // 2. Verify with Firebase Admin
  // 3. Attach user to req.user
  // 4. Call next() or return 401
  res.status(501).json({ message: 'Auth middleware not implemented' });
};
