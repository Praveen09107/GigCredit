// Lender controller
import { Request, Response } from 'express';

/**
 * Share score with selected lenders
 * @route POST /api/v1/lender/share-score
 * CRITICAL: This is the main integration point with NBFCs
 */
export const shareScore = async (req: Request, res: Response) => {
  // TODO: Backend implements (CRITICAL)
  // 1. Validate consent
  // 2. Call lender API (Bajaj/Indifi)
  // 3. Store consent record
  // 4. Return sharing confirmation
  res.status(501).json({ message: 'Not implemented' });
};

/**
 * Get loan offers for user
 * @route GET /api/v1/lender/offers/:userId
 */
export const getLoanOffers = async (req: Request, res: Response) => {
  // TODO: Backend implements
  // 1. Fetch offers from lender APIs
  // 2. Aggregate and sort
  // 3. Return to user
  res.status(501).json({ message: 'Not implemented' });
};
