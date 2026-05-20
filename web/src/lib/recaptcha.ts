"use client";

const RECAPTCHA_SCRIPT_ID = "recaptcha-enterprise-script";

type GrecaptchaEnterprise = {
  ready: (callback: () => void) => void;
  execute: (siteKey: string, options: { action: string }) => Promise<string>;
};

declare global {
  interface Window {
    grecaptcha?: {
      enterprise?: GrecaptchaEnterprise;
    };
  }
}

function loadRecaptchaEnterprise(siteKey: string): Promise<void> {
  return new Promise((resolve, reject) => {
    if (window.grecaptcha?.enterprise) {
      resolve();
      return;
    }

    const existingScript = document.getElementById(RECAPTCHA_SCRIPT_ID) as HTMLScriptElement | null;
    if (existingScript) {
      existingScript.addEventListener("load", () => resolve(), { once: true });
      existingScript.addEventListener("error", () => reject(new Error("Failed to load reCAPTCHA Enterprise")), {
        once: true,
      });
      return;
    }

    const script = document.createElement("script");
    script.id = RECAPTCHA_SCRIPT_ID;
    script.src = `https://www.google.com/recaptcha/enterprise.js?render=${encodeURIComponent(siteKey)}`;
    script.async = true;
    script.defer = true;
    script.addEventListener("load", () => resolve(), { once: true });
    script.addEventListener("error", () => reject(new Error("Failed to load reCAPTCHA Enterprise")), { once: true });
    document.head.appendChild(script);
  });
}

export async function executeRecaptcha(action: string): Promise<string | null> {
  if (typeof window === "undefined") return null;

  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  if (!siteKey) {
    console.warn("reCAPTCHA site key is not configured");
    return null;
  }

  await loadRecaptchaEnterprise(siteKey);

  return new Promise((resolve, reject) => {
    const enterprise = window.grecaptcha?.enterprise;
    if (!enterprise) {
      reject(new Error("reCAPTCHA Enterprise is not available"));
      return;
    }

    enterprise.ready(() => {
      enterprise.execute(siteKey, { action }).then(resolve).catch(reject);
    });
  });
}
