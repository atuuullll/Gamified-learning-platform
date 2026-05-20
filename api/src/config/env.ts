import 'dotenv/config';

const parseCsv = (value: string | undefined, fallback: string[]) => {
  if (!value) {
    return fallback;
  }

  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 5000),
  corsOrigins: parseCsv(process.env.CORS_ORIGINS, ['http://localhost:3000', 'http://localhost:3001']),
  geminiApiKey: process.env.GEMINI_API_KEY,
  cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET,
  recaptchaSecretKey: process.env.RECAPTCHA_SECRET_KEY,
  recaptchaEnterpriseApiKey: process.env.RECAPTCHA_ENTERPRISE_API_KEY,
  recaptchaSiteKey: process.env.RECAPTCHA_SITE_KEY,
  recaptchaScoreThreshold: Number(process.env.RECAPTCHA_SCORE_THRESHOLD ?? 0.5),
  firebase: {
    type: process.env.FIREBASE_TYPE,
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKeyId: process.env.FIREBASE_PRIVATE_KEY_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    clientId: process.env.FIREBASE_CLIENT_ID,
    authUri: process.env.FIREBASE_AUTH_URI,
    tokenUri: process.env.FIREBASE_TOKEN_URI,
    authProviderX509CertUrl: process.env.FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
    clientX509CertUrl: process.env.FIREBASE_CLIENT_X509_CERT_URL,
    universeDomain: process.env.FIREBASE_UNIVERSE_DOMAIN,
  },
};

export const isDevelopment = env.nodeEnv === 'development';
