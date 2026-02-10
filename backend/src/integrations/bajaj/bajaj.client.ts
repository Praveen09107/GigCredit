// Bajaj Finance API client
/**
 * CRITICAL: Integration with Bajaj Finance NBFC
 * Documentation: [Bajaj API docs link]
 */
export class BajajClient {
  /**
   * Share credit score with Bajaj
   */
  async shareScore(data: {
    userId: string;
    score: number;
    name: string;
    phone: string;
  }): Promise<{ applicationId: string }> {
    // TODO: Backend implements
    // 1. Authenticate with Bajaj API
    // 2. POST score data
    // 3. Return application ID
    throw new Error('Not implemented');
  }

  /**
   * Get loan offers from Bajaj
   */
  async getLoanOffers(applicationId: string): Promise<any[]> {
    // TODO: Backend implements
    throw new Error('Not implemented');
  }
}
