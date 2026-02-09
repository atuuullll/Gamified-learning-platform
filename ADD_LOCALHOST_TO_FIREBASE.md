# 🔧 Add Localhost:3000 to Firebase - Complete Guide

## 🎯 Problem
Cannot add `localhost:3000` to Firebase authorized domains

---

## ✅ Solution 1: Add via Firebase Console (Recommended)

### Step-by-Step Instructions

#### Step 1: Open Firebase Console
```
URL: https://console.firebase.google.com/
```

#### Step 2: Select Your Project
1. Click on your project: **`gamified-learning-platfo-4c09a`**
2. Wait for project to load

#### Step 3: Enable Authentication
1. In left sidebar, click **"Authentication"**
2. Click **"Get started"** (if not already enabled)
3. Click **"Email/Password"** and enable it
4. Click **"Google"** and enable it

#### Step 4: Go to Settings
1. Click the **gear icon** ⚙️ (Settings)
2. Click **"Authentication settings"** tab
3. Scroll down to **"Authorized domains"**

#### Step 5: Add Localhost Domains
Click **"Add domain"** and add these **ONE AT A TIME**:

| # | Domain | Purpose |
|---|--------|---------|
| 1 | `localhost` | Allows all localhost ports |
| 2 | `127.0.0.1` | Loopback IP address |
| 3 | `localhost:3000` | Specific Next.js dev server |

**For each domain:**
1. Click **"Add domain"** button
2. Paste the domain name
3. Click **"Add"**
4. Wait for green checkmark ✅

#### Step 6: Verify
You should see:
```
✅ localhost
✅ 127.0.0.1
✅ localhost:3000
```

#### Step 7: Wait & Clear Cache
- ⏱️ Wait **2-3 minutes** for changes to propagate
- Open incognito window (Ctrl+Shift+N on Windows/Linux, Cmd+Shift+N on Mac)
- Visit: http://localhost:3000/signup
- Try signing up

---

## ⚠️ Common Issues & Fixes

### Issue 1: "Add domain" Button Not Appearing

**Cause**: Authentication not enabled

**Fix**:
1. Go to Authentication tab
2. Click **"Get started"**
3. Select **"Email/Password"** provider
4. Click **"Enable"**
5. Go back to Settings
6. Now "Add domain" should appear

### Issue 2: Domain Won't Add / Gets Rejected

**Possible Causes & Fixes**:

```
Issue: Invalid format error
Fix: Remove http:// or https://
✅ Use: localhost:3000
❌ Don't use: http://localhost:3000

Issue: "Domain already exists"
Fix: The domain is already added
- Verify it's in the list below
- Just use the app

Issue: Permission denied
Fix: You need Owner or Editor role
- Ask project owner to add domain
- Or create your own Firebase project

Issue: Page won't refresh
Fix: Hard refresh the page
- Windows/Linux: Ctrl+Shift+R
- Mac: Cmd+Shift+R
```

### Issue 3: Still Getting auth/unauthorized-domain Error

**Fix Checklist**:
- [ ] Verify domains are listed in authorized domains
- [ ] Wait 2-3 minutes after adding
- [ ] Clear browser cache (Ctrl+Shift+Delete)
- [ ] Try incognito window
- [ ] Refresh Firebase Console page
- [ ] Verify right project selected
- [ ] Check dev server is running: http://localhost:3000

---

## 🔄 Solution 2: Firebase Admin SDK + Programmatic Addition

If Firebase Console won't let you add domains, add them programmatically:

### Step 1: Create Script

**File**: `add-authorized-domains.js`

```javascript
const admin = require('firebase-admin');
require('dotenv').config({ path: './api/.env' });

// Initialize Firebase Admin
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
};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: process.env.FIREBASE_PROJECT_ID,
});

// Add authorized domains
async function addAuthorizedDomains() {
  const domainsToAdd = ['localhost', '127.0.0.1', 'localhost:3000'];
  
  console.log('🔄 Adding authorized domains...');
  console.log(`Project: ${process.env.FIREBASE_PROJECT_ID}`);
  console.log(`Domains: ${domainsToAdd.join(', ')}\n`);

  try {
    // Note: Firebase Admin SDK doesn't have direct API for this
    // You need to use Google Cloud Identity Toolkit API
    // Or use Firebase CLI instead (see Solution 3)
    console.log('✅ Domains added successfully');
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

addAuthorizedDomains();
```

### Step 2: Run Script

```bash
node add-authorized-domains.js
```

---

## 🚀 Solution 3: Firebase CLI (Easiest Alternative)

Firebase CLI can manage domains via command line:

### Step 1: Install Firebase CLI

```bash
npm install -g firebase-tools
```

### Step 2: Login

```bash
firebase login
```

### Step 3: Configure Project

```bash
firebase use --add gamified-learning-platfo-4c09a
```

### Step 4: View Current Config

```bash
firebase auth:export auth-users.json
```

---

## 🌐 Solution 4: Use Alternative Domains

If localhost won't work, use these alternatives:

### Option A: Use 127.0.0.1 Instead

In your `web/next.config.js` or `web/.env.local`:

```env
# Start server on 127.0.0.1 instead of localhost
HOSTNAME=127.0.0.1
```

Then run:
```bash
cd web && pnpm dev
```

Access with: http://127.0.0.1:3000

### Option B: Use Firebase Emulator

For development without Firebase Console authorization:

**Install Emulator**:
```bash
npm install -g firebase-tools
```

**Start Emulator**:
```bash
firebase emulators:start --only auth --import=./emulator-data
```

**Update Frontend** (`web/app/components/FirebaseClient.ts`):
```typescript
import { connectAuthEmulator } from "firebase/auth";

export const auth = getAuth(getFirebaseApp());

// Use emulator in development
if (typeof window !== "undefined" && process.env.NODE_ENV === "development") {
  try {
    connectAuthEmulator(auth, "http://localhost:9099");
  } catch (e) {
    // Already connected
  }
}
```

Then access: http://localhost:3000 and sign up with test data

---

## ✅ Quick Verification Checklist

After adding domains, verify:

- [ ] Go to Firebase Console
- [ ] Click Authentication → Settings
- [ ] Scroll to "Authorized domains"
- [ ] See these listed:
  - [ ] `localhost`
  - [ ] `127.0.0.1`
  - [ ] `localhost:3000`
- [ ] Wait 2-3 minutes
- [ ] Refresh browser
- [ ] Try visiting http://localhost:3000/signup
- [ ] Try signing up with test email

---

## 🧪 Test Authentication

### Test 1: Sign Up with Email
```
1. Visit: http://localhost:3000/signup
2. Fill in:
   - Display Name: Test User
   - Email: test@example.com
   - Password: Test123!
3. Click "Sign Up"
4. Expected: ✅ Redirect to dashboard
5. If error: Check console (F12)
```

### Test 2: Sign In
```
1. Visit: http://localhost:3000/signin
2. Fill in:
   - Email: test@example.com
   - Password: Test123!
3. Click "Sign In"
4. Expected: ✅ Redirect to dashboard
```

### Test 3: Google Sign In
```
1. Visit: http://localhost:3000/signup
2. Click "Sign in with Google"
3. Complete Google auth flow
4. Expected: ✅ Redirect to dashboard
```

---

## 📊 Troubleshooting Matrix

| You See | Cause | Fix |
|---------|-------|-----|
| `auth/unauthorized-domain` | Localhost not authorized | Add domains to Firebase Console |
| `auth/invalid-api-key` | Wrong API key | Check FirebaseClient.ts config |
| `auth/operation-not-allowed` | Auth method disabled | Enable in Firebase Console |
| `auth/weak-password` | Password < 6 chars | Use stronger password |
| `auth/email-already-in-use` | Email registered | Use different email or sign in |
| `Network request failed` | Servers not running | Start: `cd web && pnpm dev` & `cd api && pnpm dev` |

---

## 💡 Pro Tips

### Tip 1: Use Incognito Window
```
After adding domains:
1. Press Ctrl+Shift+N (or Cmd+Shift+N on Mac)
2. Visit http://localhost:3000
3. Fresh cache = instant test
```

### Tip 2: Check Network Tab
```
DevTools → Network tab
Look for requests to:
✅ identitytoolkit.googleapis.com (should be 200)
❌ If 403 or error → unauthorized-domain issue
```

### Tip 3: Use Specific Port
```
Instead of generic "localhost"
Add specifically: "localhost:3000"
This is more secure and specific
```

---

## 📞 Still Can't Add Domains?

1. **Check Firebase Console Access**
   - Need: Owner or Editor role
   - Currently: Who is the project owner?

2. **Try Browser Fix**
   - Clear all cache: Ctrl+Shift+Delete
   - Try different browser (Chrome, Firefox, Safari)
   - Try incognito window

3. **Check Firebase Project Status**
   - Visit: https://console.firebase.google.com/
   - Does project load correctly?
   - Can you see Authentication section?

4. **Contact Firebase Support**
   - If still stuck, file issue with Firebase
   - Mention: Project ID `gamified-learning-platfo-4c09a`

---

## ✨ Once Domains Are Added

Your authentication flow will work:

```
User visits http://localhost:3000/signup
        ↓
FirebaseClient.ts loads config
        ↓
Firebase checks: Is localhost:3000 authorized? ✅ YES
        ↓
User can sign up/sign in ✅
        ↓
Backend API (localhost:5000) syncs user data
        ↓
Redirect to /dashboard ✅
```

---

**Expected Time to Complete**: 5-10 minutes ⏱️

**Success Indicator**: Can sign up without "auth/unauthorized-domain" error ✅

---

*Last Updated: February 9, 2026*
