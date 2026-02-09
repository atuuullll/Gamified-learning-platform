# ⚡ Quick Fix: Authentication "auth/unauthorized-domain" Error

## 🎯 The Problem
When you try to sign up or log in, you get:
```
Firebase: Error (auth/unauthorized-domain)
```

## ✅ The Fix (2 Minutes)

### What You Need to Do:
1. **Go to Firebase Console**: https://console.firebase.google.com/
2. **Select project**: `gamified-learning-platfo-4c09a`
3. **Go to**: Authentication → Settings (gear icon)
4. **Find**: "Authorized domains" section
5. **Click**: "Add domain" and add:
   - `localhost`
   - `127.0.0.1`
   - `localhost:3000`

### Result:
✅ Firebase now allows your local development server to authenticate users

---

## 🚀 Verify the Fix

### Step 1: Run Both Servers
```bash
# Terminal 1 - Web Server
cd web && pnpm dev
# Output: ▲ Next.js X.X.X ready on http://localhost:3000

# Terminal 2 - API Server
cd api && pnpm dev
# Output: Server is running on http://localhost:5000
```

### Step 2: Test Sign Up
1. Open http://localhost:3000/signup
2. Try signing up with email/password
3. **Success?** ✅ Problem solved!
4. **Still getting error?** See troubleshooting below

---

## 🔧 Troubleshooting

### Still seeing "auth/unauthorized-domain"?

1. **Clear browser cache**
   - Press: Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
   - Clear: Cookies, Cache, and Cached Images
   - Try again

2. **Check Firebase Console Updated**
   - Wait 2-3 minutes after adding domains
   - Refresh Firebase Console page
   - Verify domains are listed under Authorized domains

3. **Verify Your Dev Server**
   - Make sure http://localhost:3000 is running
   - Check in browser address bar
   - Open DevTools (F12) → Network tab → look for errors

### Getting other errors?

| Error | Fix |
|-------|-----|
| `auth/invalid-email` | Use valid email format (user@example.com) |
| `auth/weak-password` | Password must be 6+ characters |
| `auth/email-already-in-use` | This email is already registered |
| `Network request failed` | Check both servers are running |

---

## 📊 Configuration Checklist

- [x] **Backend Running**: http://localhost:5000 ✅
- [x] **Frontend Running**: http://localhost:3000 ✅
- [x] **Firebase Project**: `gamified-learning-platfo-4c09a` ✅
- [x] **CORS Configured**: API allows localhost:3000 ✅
- [ ] **Authorized Domains**: Add localhost to Firebase Console ⏳ **YOU ARE HERE**

---

## 📞 Still Need Help?

1. Open detailed guide:
   ```bash
   cat FIREBASE_AUTH_TROUBLESHOOTING.md
   ```

2. Run verification script:
   ```bash
   bash verify-firebase-auth.sh
   ```

3. Check browser console (DevTools → Console tab):
   - Look for exact error message
   - Note any warnings

4. See these files for configuration:
   - Frontend: `web/app/components/FirebaseClient.ts`
   - Backend: `api/src/config/firebase.ts`
   - Routes: `api/src/routes/auth.routes.ts`

---

**Last Updated**: February 9, 2026
