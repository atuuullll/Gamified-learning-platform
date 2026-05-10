# Firebase Configuration Guide

## ✅ Secure Setup (Already Configured)

Your Firebase service account credentials have been securely configured in the API backend.

### Files Created/Modified:

1. **`.env` file** (⚠️ NEVER COMMIT - Already in .gitignore)
   - Contains all Firebase credentials
   - Private keys stored safely
   - Only used in development/production environment

2. **`.env.sample` file** (Safe to commit)
   - Template with placeholder values
   - Shows required environment variables
   - Can be safely shared in version control

3. **`src/config/firebase.ts`** (Safe to commit)
   - Loads credentials from environment variables
   - Initializes Firebase Admin SDK
   - Never exposes sensitive data in code

## 📋 Environment Variables

Your `.env` file contains:

```
FIREBASE_TYPE=service_account
FIREBASE_PROJECT_ID=gamified-learning-platfo-4c09a
FIREBASE_PRIVATE_KEY_ID=5f32d85b1de67dac40c5436a80ac915c7c068140
FIREBASE_PRIVATE_KEY=your_firebase_private_key_with_escaped_newlines
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@...
FIREBASE_CLIENT_ID=103865035363232806509
FIREBASE_AUTH_URI=https://accounts.google.com/o/oauth2/auth
FIREBASE_TOKEN_URI=https://oauth2.googleapis.com/token
FIREBASE_AUTH_PROVIDER_X509_CERT_URL=https://www.googleapis.com/oauth2/v1/certs
FIREBASE_CLIENT_X509_CERT_URL=https://www.googleapis.com/robot/v1/metadata/x509/...
FIREBASE_UNIVERSE_DOMAIN=googleapis.com
```

## 🔐 Security Best Practices

### ✅ What We Did Right

1. **Private key stored in `.env`** (not in code)
   - Located at: `/api/.env`
   - Added to `.gitignore`
   - Never committed to version control

2. **Configuration file loads from environment**
   - File: `src/config/firebase.ts`
   - Safe to commit
   - Uses process.env variables

3. **Sample file for documentation**
   - File: `.env.sample`
   - Shows required variables
   - Safe to share and commit

### ⚠️ Important Rules

**NEVER DO THIS:**
```typescript
// ❌ WRONG - Don't hardcode credentials
const credentials = {
  "private_key": "your_firebase_private_key"
}
```

**DO THIS INSTEAD:**
```typescript
// ✅ CORRECT - Load from environment
const serviceAccount = {
  private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
}
```

## 🚀 Using Firebase in Code

### Example: Initialize Firebase Admin

```typescript
import { firebaseAdmin } from './config/firebase.js';

// Use Firebase Admin features
const db = firebaseAdmin.firestore();
const auth = firebaseAdmin.auth();
```

### Example: Custom Claims

```typescript
import { firebaseAdmin } from './config/firebase.js';

async function setUserRole(uid: string, role: string) {
  await firebaseAdmin.auth().setCustomUserClaims(uid, { role });
}
```

### Example: Firestore Operations

```typescript
import { firebaseAdmin } from './config/firebase.js';

const db = firebaseAdmin.firestore();

async function getUserData(uid: string) {
  const doc = await db.collection('users').doc(uid).get();
  return doc.data();
}
```

## 📦 Environment Setup for Deployment

### For Development
```bash
# The .env file is already configured
# Just run the server
cd /api
pnpm dev
```

### For Production
1. Set environment variables in your hosting platform:
   - Vercel: Project Settings → Environment Variables
   - Heroku: Config Vars
   - Railway: Variables
   - Docker/Custom: Set in `.env` or system environment

2. Example with Docker:
```dockerfile
ENV FIREBASE_PRIVATE_KEY="your_firebase_private_key_with_escaped_newlines"
ENV FIREBASE_CLIENT_EMAIL="firebase-adminsdk-fbsvc@..."
```

3. Example with Vercel:
```bash
vercel env add FIREBASE_PRIVATE_KEY
vercel env add FIREBASE_CLIENT_EMAIL
# ... add other variables
```

## ✅ Verification

To verify Firebase is properly configured:

```bash
# Check if .env file exists and has all variables
grep "FIREBASE" /api/.env

# Check if firebase.ts loads correctly
cd /api && pnpm dev
# Look for successful initialization message
```

## 📚 Reference

### Project ID
- `gamified-learning-platfo-4c09a`

### Service Account Email
- `firebase-adminsdk-fbsvc@gamified-learning-platfo-4c09a.iam.gserviceaccount.com`

### Firebase Console
- [Firebase Console](https://console.firebase.google.com/project/gamified-learning-platfo-4c09a)

## ⚠️ Git Safety Check

Verify Firebase credentials are NOT in version control:

```bash
# Check that .env is gitignored
git check-ignore /api/.env
# Should output: api/.env

# Verify no credentials in git history
git log --all --full-history -p -- "*private*" | head -5
# Should show nothing suspicious
```

## 🔑 Key Points

- ✅ Private key is in `.env` (not committed)
- ✅ Configuration loads from environment variables
- ✅ Safe to share `.env.sample`
- ✅ Code is safe to commit
- ✅ Ready for production deployment
- ✅ Follows security best practices

## 🆘 Troubleshooting

### Error: "Failed to initialize Firebase"
- Check all environment variables are set
- Verify `FIREBASE_PRIVATE_KEY` has correct newlines
- Make sure `.env` file exists

### Error: "Permission denied"
- Verify service account has correct permissions in Firebase Console
- Check project ID matches

### Error: "Invalid JSON in private key"
- Ensure quotes are properly escaped in `.env`
- Private key should be wrapped in quotes: `"-----BEGIN...-----END-----"`

---

**Status**: ✅ Firebase is securely configured and ready to use!
