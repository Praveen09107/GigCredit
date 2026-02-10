// NBFC lender credentials configuration
export const lenderConfig = {
  bajaj: {
    apiKey: process.env.BAJAJ_API_KEY,
    apiSecret: process.env.BAJAJ_API_SECRET,
    baseUrl: process.env.BAJAJ_BASE_URL,
  },
  indifi: {
    apiKey: process.env.INDIFI_API_KEY,
    apiSecret: process.env.INDIFI_API_SECRET,
    baseUrl: process.env.INDIFI_BASE_URL,
  },
};
