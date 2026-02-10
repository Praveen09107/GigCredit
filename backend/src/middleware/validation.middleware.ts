// Validation middleware
import { Request, Response, NextFunction } from 'express';

/**
 * Generic request validation middleware
 */
export const validateRequest = (schema: any) => {
  return (req: Request, res: Response, next: NextFunction) => {
    // TODO: Backend implements
    // Use Joi or Zod for validation
    next();
  };
};
