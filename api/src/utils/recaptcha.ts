import { env } from '../config/env.js';

/**
 * reCAPTCHA verification utility
 * Verifies reCAPTCHA Enterprise tokens on the server side.
 */

interface RecaptchaAssessment {
  name?: string;
  riskAnalysis?: {
    score?: number;
    reasons?: string[];
  };
  tokenProperties?: {
    valid?: boolean;
    invalidReason?: string;
    action?: string;
    hostname?: string;
  };
}

export async function verifyRecaptchaToken(token: string, expectedAction: string): Promise<boolean> {
  try {
    const apiKey = env.recaptchaEnterpriseApiKey;
    const projectId = env.firebase.projectId;
    const siteKey = env.recaptchaSiteKey;

    if (!apiKey || !projectId || !siteKey) {
      console.warn("⚠️ reCAPTCHA Enterprise configuration is incomplete");
      return false;
    }

    const response = await fetch(
      `https://recaptchaenterprise.googleapis.com/v1/projects/${projectId}/assessments?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          event: {
            token,
            expectedAction,
            siteKey,
          },
        }),
      },
    );

    const data = await response.json() as RecaptchaAssessment & {
      error?: {
        message?: string;
      };
    };

    if (!response.ok) {
      console.warn("❌ reCAPTCHA Enterprise assessment failed:", data.error?.message ?? response.statusText);
      return false;
    }

    const tokenProperties = data.tokenProperties;
    if (!tokenProperties?.valid) {
      console.warn("❌ reCAPTCHA token invalid:", tokenProperties?.invalidReason ?? "unknown reason");
      return false;
    }

    if (tokenProperties.action !== expectedAction) {
      console.warn(`❌ reCAPTCHA action mismatch: expected ${expectedAction}, got ${tokenProperties.action}`);
      return false;
    }

    const score = data.riskAnalysis?.score ?? 0;
    if (score < env.recaptchaScoreThreshold) {
      console.warn(`⚠️ reCAPTCHA score too low: ${score}`);
      return false;
    }

    console.log(`✅ reCAPTCHA Enterprise verified (score: ${score}, assessment: ${data.name ?? "unknown"})`);
    return true;
  } catch (error) {
    console.error("❌ Error verifying reCAPTCHA Enterprise:", error);
    return false;
  }
}

export async function verifyLegacyRecaptchaToken(token: string): Promise<boolean> {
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

    if (!data.success) {
      console.warn("❌ reCAPTCHA verification failed:", data["error-codes"]);
      return false;
    }

    if (data.score < env.recaptchaScoreThreshold) {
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
