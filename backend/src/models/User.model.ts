// User model (Firestore schema)
export interface UserModel {
  id: string;
  phoneNumber: string;
  name?: string;
  platform?: string; // 'rapido' | 'swiggy' | 'uber' | 'ola'
  kycVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}
