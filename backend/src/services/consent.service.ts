// Consent service
export class ConsentService {
  /**
   * Record user consent
   */
  async recordConsent(userId: string, lenderId: string, purpose: string): Promise<{ consentId: string }> {
    // TODO: Backend implements
    throw new Error('Not implemented');
  }

  /**
   * Revoke consent
   */
  async revokeConsent(consentId: string): Promise<void> {
    // TODO: Backend implements
    throw new Error('Not implemented');
  }
}
