// Auth service
export class AuthService {
  /**
   * Generate and send OTP
   */
  async sendOTP(phoneNumber: string): Promise<{ success: boolean }> {
    // TODO: Backend implements
    throw new Error('Not implemented');
  }

  /**
   * Verify OTP and create session
   */
  async verifyOTP(phoneNumber: string, otp: string): Promise<{ token: string; userId: string }> {
    // TODO: Backend implements
    throw new Error('Not implemented');
  }
}
