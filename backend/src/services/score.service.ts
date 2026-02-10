// Score service
export class ScoreService {
  /**
   * Save score to database
   */
  async saveScore(userId: string, score: number, features: any): Promise<void> {
    // TODO: Backend implements
    throw new Error('Not implemented');
  }

  /**
   * Get score history
   */
  async getScoreHistory(userId: string, limit: number = 10): Promise<any[]> {
    // TODO: Backend implements
    throw new Error('Not implemented');
  }
}
