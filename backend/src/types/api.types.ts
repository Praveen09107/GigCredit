// API types
/**
 * Share score request
 */
export interface ShareScoreRequest {
  userId: string;
  lenderId: string;
  scoreData: {
    score: number;
    grade: string;
    features: Record<string, number>;
  };
  consent: boolean;
}

/**
 * Share score response
 */
export interface ShareScoreResponse {
  success: boolean;
  sharingId: string;
  lenderApplicationId?: string;
  timestamp: Date;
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
