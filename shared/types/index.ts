// Shared TypeScript types for GigCredit

/**
 * User model
 */
export interface User {
  id: string;
  phoneNumber: string;
  name?: string;
  platform?: 'rapido' | 'swiggy' | 'uber' | 'ola';
  kycVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Credit score data
 */
export interface CreditScore {
  id: string;
  userId: string;
  score: number; // 300-900
  grade: 'A' | 'B' | 'C' | 'D' | 'E';
  features: Record<string, number>; // 30 features
  createdAt: Date;
}

/**
 * Transaction data
 */
export interface Transaction {
  id: string;
  date: Date;
  amount: number;
  type: 'credit' | 'debit';
  category: string;
  description: string;
}

/**
 * Lender information
 */
export interface Lender {
  id: string;
  name: string;
  logo: string;
  type: 'nbfc' | 'bank';
}

/**
 * Loan offer
 */
export interface LoanOffer {
  lenderId: string;
  lenderName: string;
  amount: number;
  interestRate: number;
  tenure: number; // months
  emiAmount: number;
}

/**
 * Consent record
 */
export interface Consent {
  id: string;
  userId: string;
  lenderId: string;
  purpose: string;
  grantedAt: Date;
  revokedAt?: Date;
  isActive: boolean;
}

/**
 * API Response wrapper
 */
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}
