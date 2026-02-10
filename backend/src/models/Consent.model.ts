// Consent model (Firestore schema)
export interface ConsentModel {
  id: string;
  userId: string;
  lenderId: string;
  purpose: string;
  grantedAt: Date;
  revokedAt?: Date;
  isActive: boolean;
}
