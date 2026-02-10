// Score model (Firestore schema)
export interface ScoreModel {
  id: string;
  userId: string;
  score: number; // 300-900
  grade: string; // 'A' | 'B' | 'C' | 'D' | 'E'
  features: Record<string, number>; // 30 features
  createdAt: Date;
}
