import { env } from '../config/env.js';

/**
 * reCAPTCHA verification utility
 * Verifies reCAPTCHA v3 tokens on the server side
 */

export async function verifyRecaptchaToken(token: string): Promise<boolean> {
  try {
    const secretKey = env.recaptchaSecretKey;
    
    if (!secretKey) {
      console.warn("⚠️ reCAPTCHA secret key not configured");
      return false;
    }

    const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: `secret=${secretKey}&response=${token}`,
    });

    const data = await response.json();

    // Verify the response
    if (!data.success) {
      console.warn("❌ reCAPTCHA verification failed:", data["error-codes"]);
      return false;
    }

    // reCAPTCHA v3 returns a score between 0.0 and 1.0
    // 1.0 is very likely a legitimate interaction, 0.0 is very likely a bot
    const scoreThreshold = 0.5; // Adjust based on your needs
    
    if (data.score < scoreThreshold) {
      console.warn(`⚠️ reCAPTCHA score too low: ${data.score}`);
      return false;
    }

    console.log(`✅ reCAPTCHA verified (score: ${data.score})`);
    return true;
  } catch (error) {
    console.error("❌ Error verifying reCAPTCHA:", error);
    return false;
  }
}
