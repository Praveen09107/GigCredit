// Indifi API client
/**
 * CRITICAL: Integration with Indifi NBFC
 * Documentation: [Indifi API docs link]
 */
export class IndifiClient {
  /**
   * Share credit score with Indifi
   */
  async shareScore(data: {
    userId: string;
    score: number;
    name: string;
    phone: string;
  }): Promise<{ applicationId: string }> {
    // TODO: Backend implements
    // 1. Authenticate with Indifi API
    // 2. POST score data
    // 3. Return application ID
    throw new Error('Not implemented');
  }

  /**
   * Get loan offers from Indifi
   */
  async getLoanOffers(applicationId: string): Promise<any[]> {
    // TODO: Backend implements
    throw new Error('Not implemented');
  }
}
