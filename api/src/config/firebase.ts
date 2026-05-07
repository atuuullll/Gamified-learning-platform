import admin from 'firebase-admin';
import type { DecodedIdToken, UserRecord } from 'firebase-admin/auth';

/**
 * Initialize Firebase Admin SDK with credentials from environment variables
 * This keeps sensitive credentials out of the codebase
 */
export function initializeFirebase() {
  const serviceAccount = {
    type: process.env.FIREBASE_TYPE,
    project_id: process.env.FIREBASE_PROJECT_ID,
    private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
    private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    client_email: process.env.FIREBASE_CLIENT_EMAIL,
    client_id: process.env.FIREBASE_CLIENT_ID,
    auth_uri: process.env.FIREBASE_AUTH_URI,
    token_uri: process.env.FIREBASE_TOKEN_URI,
    auth_provider_x509_cert_url: process.env.FIREBASE_AUTH_PROVIDER_X509_CERT_URL,
    client_x509_cert_url: process.env.FIREBASE_CLIENT_X509_CERT_URL,
    universe_domain: process.env.FIREBASE_UNIVERSE_DOMAIN,
  } as admin.ServiceAccount;

  if (!admin.apps.length) {
    const appConfig: any = {
      credential: admin.credential.cert(serviceAccount),
    };
    
    if (process.env.FIREBASE_PROJECT_ID) {
      appConfig.projectId = process.env.FIREBASE_PROJECT_ID;
    }
    
    admin.initializeApp(appConfig);
  }

  return admin;
}

export const firebaseAdmin = initializeFirebase();

/**
 * Authentication Utilities
 */

/**
 * Verify Firebase ID token
 * @param idToken - ID token from client
 * @returns Decoded token with user claims
 */
export async function verifyIdToken(idToken: string): Promise<DecodedIdToken> {
  try {
    const decodedToken = await firebaseAdmin.auth().verifyIdToken(idToken);
    console.log("✅ ID token verified for user:", decodedToken.uid);
    return decodedToken;
  } catch (error) {
    console.error("❌ Error verifying ID token:", error);
    throw error;
  }
}

/**
 * Get user information from Firebase Auth
 * @param uid - User ID
 * @returns User record with details
 */
export async function getUser(uid: string): Promise<UserRecord> {
  try {
    const user = await firebaseAdmin.auth().getUser(uid);
    console.log("✅ User retrieved:", uid);
    return user;
  } catch (error) {
    console.error("❌ Error getting user:", error);
    throw error;
  }
}

/**
 * Create a custom token for a user
 * Useful for custom authentication flows
 * @param uid - User ID
 * @returns Custom token
 */
export async function createCustomToken(uid: string): Promise<string> {
  try {
    const customToken = await firebaseAdmin.auth().createCustomToken(uid);
    console.log("✅ Custom token created for user:", uid);
    return customToken;
  } catch (error) {
    console.error("❌ Error creating custom token:", error);
    throw error;
  }
}

/**
 * Get user by email
 * @param email - User email
 * @returns User record
 */
export async function getUserByEmail(email: string): Promise<UserRecord> {
  try {
    const user = await firebaseAdmin.auth().getUserByEmail(email);
    console.log("✅ User retrieved by email:", email);
    return user;
  } catch (error) {
    console.error("❌ Error getting user by email:", error);
    throw error;
  }
}

/**
 * Create a new user
 * @param email - User email
 * @param password - User password
 * @param displayName - User display name (optional)
 * @returns User record
 */
export async function createUser(
  email: string,
  password: string,
  displayName?: string
): Promise<UserRecord> {
  try {
    const userRecord = await firebaseAdmin.auth().createUser({
      email,
      password,
      displayName: displayName || null
    });
    console.log("✅ User created:", userRecord.uid);
    return userRecord;
  } catch (error) {
    console.error("❌ Error creating user:", error);
    throw error;
  }
}

/**
 * Delete a user
 * @param uid - User ID
 */
export async function deleteUser(uid: string): Promise<void> {
  try {
    await firebaseAdmin.auth().deleteUser(uid);
    console.log("✅ User deleted:", uid);
  } catch (error) {
    console.error("❌ Error deleting user:", error);
    throw error;
  }
}

/**
 * Update user claims (custom claims)
 * Useful for role-based access control
 * @param uid - User ID
 * @param customClaims - Custom claims object
 */
export async function setCustomUserClaims(uid: string, customClaims: any): Promise<void> {
  try {
    await firebaseAdmin.auth().setCustomUserClaims(uid, customClaims);
    console.log("✅ Custom claims set for user:", uid);
  } catch (error) {
    console.error("❌ Error setting custom claims:", error);
    throw error;
  }
}

/**
 * Disable a user account
 * Forces user to re-authenticate
 * @param uid - User ID
 */
export async function disableUser(uid: string): Promise<void> {
  try {
    await firebaseAdmin.auth().updateUser(uid, { disabled: true });
    console.log("✅ User disabled:", uid);
  } catch (error) {
    console.error("❌ Error disabling user:", error);
    throw error;
  }
}

/**
 * Enable a user account
 * @param uid - User ID
 */
export async function enableUser(uid: string): Promise<void> {
  try {
    await firebaseAdmin.auth().updateUser(uid, { disabled: false });
    console.log("✅ User enabled:", uid);
  } catch (error) {
    console.error("❌ Error enabling user:", error);
    throw error;
  }
}
