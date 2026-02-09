# 🔧 Firebase Authentication Troubleshooting Guide

## Problem: "auth/unauthorized-domain" Error

When signing up or logging in, you see:
```
Error: Firebase: Error (auth/unauthorized-domain)
```

---

## ✅ Solution 1: Whitelist Localhost in Firebase Console (Recommended)

### Prerequisites
- Firebase project owner or editor access
- Access to [Firebase Console](https://console.firebase.google.com/)

### Steps

#### 1. Navigate to Firebase Authentication Settings
```
1. Go to https://console.firebase.google.com/
2. Select project: "gamified-learning-platfo-4c09a"
3. Click "Authentication" (left sidebar)
4. Click "Settings" tab (gear icon)
```

#### 2. Add Authorized Domains
In the **Authorized domains** section:

| Domain | Purpose |
|--------|---------|
| `localhost` | Local development (all ports) |
| `127.0.0.1` | Loopback IP address |
| `localhost:3000` | Specific dev server port |

**How to add:**
1. Click **"Add domain"** button
2. Enter domain name
3. Click **"Add"**
4. Repeat for all three domains

#### 3. Wait for Changes
- Firebase typically takes **1-2 minutes** to apply changes
- You may need to clear browser cache (Ctrl+Shift+Delete)

---

## 🔍 Verify Configuration

After adding domains, check:

```bash
# Check if your dev server is running on the correct port
curl http://localhost:3000

# Expected output: HTML content from Next.js
```

**Test in Browser:**
1. Open http://localhost:3000/signup
2. Try signing up with email/password
3. If successful, error is resolved! ✅

---

## ⚙️ Solution 2: Configure Firebase Emulator (Alternative)

For development without modifying Firebase Console settings:

### Step 1: Add Emulator Configuration

Update [web/app/components/FirebaseClient.ts](web/app/components/FirebaseClient.ts):

```typescript
import { connectAuthEmulator } from "firebase/auth";

export function getFirebaseApp() {
  return getApps().length ? getApp() : initializeApp(firebaseConfig);
}

export const auth = getAuth(getFirebaseApp());

// Enable emulator in development
if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  try {
    connectAuthEmulator(auth, "http://localhost:9099", { disableWarnings: true });
  } catch (error) {
    // Emulator already connected
  }
}
```

### Step 2: Start Firebase Emulator

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Start emulator (in project root)
firebase emulators:start --only auth

# Output should show:
# Auth emulator listening at http://localhost:9099
```

### Step 3: Test Authentication
- Visit http://localhost:3000/signup
- Sign up with test credentials
- Emulator creates mock users (no real accounts)

---

## 🚀 Production Deployment

When deploying to production, add your domain:

```bash
# For Vercel/Netlify deployments
Domain: your-domain.com

# In Firebase Console → Settings → Authorized domains
✅ your-domain.com
✅ www.your-domain.com
```

---

## 🐛 Debugging Checklist

- [ ] Authorized domains added in Firebase Console
- [ ] Browser cache cleared (Ctrl+Shift+Delete)
- [ ] Development server running (http://localhost:3000)
- [ ] Firebase project ID matches: `gamified-learning-platfo-4c09a`
- [ ] firebaseConfig.authDomain matches console setting
- [ ] Waited 1-2 minutes after adding domains

---

## 📧 Common Error Messages

| Error | Cause | Solution |
|-------|-------|----------|
| `auth/unauthorized-domain` | Domain not whitelisted | Add domain to Firebase Console |
| `auth/invalid-api-key` | Invalid Firebase config | Check FirebaseClient.ts config |
| `auth/operation-not-allowed` | Auth method disabled | Enable in Firebase Console → Settings |
| `auth/weak-password` | Password < 6 chars | Use stronger password |

---

## 🔗 Related Files

- **Frontend Config**: [web/app/components/FirebaseClient.ts](web/app/components/FirebaseClient.ts)
- **Backend Config**: [api/src/config/firebase.ts](api/src/config/firebase.ts)
- **Sign In Page**: [web/app/(auth)/signin/page.tsx](web/app/(auth)/signin/page.tsx)
- **Sign Up Page**: [web/app/(auth)/signup/page.tsx](web/app/(auth)/signup/page.tsx)
- **Auth Controller**: [api/src/controllers/auth.controller.ts](api/src/controllers/auth.controller.ts)

---

## 📞 Need Help?

**Still getting the error?**

1. Check Firebase Console console logs
2. Open browser DevTools → Console tab
3. Check exact error message
4. Verify Firebase project ID matches
5. Clear cookies and browser storage
6. Try incognito/private window

---

*Last Updated: February 9, 2026*
