// Database configuration
export const databaseConfig = {
  firestore: {
    projectId: process.env.FIREBASE_PROJECT_ID,
    collections: {
      users: 'users',
      scores: 'scores',
      consents: 'consents',
      transactions: 'transactions',
    },
  },
};
