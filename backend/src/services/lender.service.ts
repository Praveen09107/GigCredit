// Lender service - CRITICAL FILE
/**
 * CRITICAL: This service handles NBFC API integration
 * Frontend expects this exact interface
 */
export class LenderService {
  /**
   * Share score with lender (Bajaj/Indifi)
   * @param userId User ID
   * @param lenderId Lender ID ('bajaj' | 'indifi')
   * @param scoreData Score data to share
   * @returns Sharing confirmation
   */
  async shareScoreWithLender(
    userId: string,
    lenderId: string,
    scoreData: {
      score: number;
      grade: string;
      features: Record<string, number>;
    }
  ): Promise<{
    success: boolean;
    sharingId: string;
    timestamp: Date;
  }> {
    // TODO: Backend implements (CRITICAL)
    // 1. Call appropriate lender API
    // 2. Record consent
    // 3. Return confirmation
    throw new Error('Not implemented');
  }

  /**
   * Get loan offers from lenders
   */
  async getLoanOffers(userId: string): Promise<any[]> {
    // TODO: Backend implements
    throw new Error('Not implemented');
  }
}
