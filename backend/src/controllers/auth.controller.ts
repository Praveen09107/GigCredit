// Auth controller
import { Request, Response } from 'express';

/**
 * Send OTP to user's phone number
 * @route POST /api/v1/auth/send-otp
 */
export const sendOTP = async (req: Request, res: Response) => {
  // TODO: Backend implements
  // 1. Validate phone number
  // 2. Generate OTP
  // 3. Send via SMS service
  // 4. Store in Firebase Auth
  res.status(501).json({ message: 'Not implemented' });
};

/**
 * Verify OTP and create session
 * @route POST /api/v1/auth/verify-otp
 */
export const verifyOTP = async (req: Request, res: Response) => {
  // TODO: Backend implements
  // 1. Validate OTP
  // 2. Create Firebase Auth token
  // 3. Return user data + token
  res.status(501).json({ message: 'Not implemented' });
};
