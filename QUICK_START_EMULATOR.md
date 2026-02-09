# 🚀 Quick Start - Firebase Emulator Setup

## ✅ Changes Already Made

I've updated your code to use **Firebase Emulator** automatically:

1. ✅ **Updated `web/app/components/FirebaseClient.ts`**
   - Detects development environment
   - Auto-connects to Firebase Emulator on `http://localhost:9099`
   - Falls back to production Firebase if emulator unavailable

2. ✅ **Created `.firebaserc`**
   - Configures Firebase CLI for your project

3. ✅ **Created startup scripts**
   - `start-all.sh` - For automatic startup
   - This guide - For manual startup

---

## 🚀 Start Now (Choose One Option)

### 🔥 Option 1: Manual Start (No Firebase CLI Needed)

**Step 1: Terminal 1 - Install Firebase Tools**
```bash
npm install firebase-tools
firebase emulators:start --only auth
```

Expected output:
```
✓ Auth Emulator running on http://localhost:9099
```

**Step 2: Terminal 2 - Start API Server**
```bash
cd /workspaces/Gamified-learning-platform/api
pnpm dev
```

Expected output:
```
Server is running on http://localhost:5000
```

**Step 3: Terminal 3 - Start Web Server**
```bash
cd /workspaces/Gamified-learning-platform/web
pnpm dev
```

Expected output:
```
▲ Next.js X.X.X ready on http://localhost:3000
```

**Step 4: Test**
```
1. Visit: http://localhost:3000/signup
2. Sign up with:
   - Display Name: Test User
   - Email: test@example.com
   - Password: Test123456
3. Click Sign Up → Should work! ✅
```

---

### 🤖 Option 2: Automatic Start

```bash
bash /workspaces/Gamified-learning-platform/start-all.sh
```

Then test at: http://localhost:3000/signup

---

## 🧪 Test Authentication

### Expected Flow

```
User at http://localhost:3000/signup
              ↓
Browser loads Firebase Client
              ↓
Detects: development + localhost
              ↓
Connects to http://localhost:9099 (Emulator)
              ↓
User signs up with email/password
              ↓
Emulator creates test user
              ↓
Backend receives uid + email
              ↓
User redirected to /dashboard
              ↓
✅ Success! No auth errors
```

---

## ✨ What's Working Now

✅ **Emulator Code Added**
- Auto-detection of development environment
- Auto-connection to emulator
- Console logs show connection status

✅ **Firebase Configuration**
- Project ID: `gamified-learning-platfo-4c09a`
- All credentials configured
- Ready to use

✅ **Backend Ready**
- API server waiting for requests
- User storage configured
- Works with emulator users

---

## 🎯 Three Quick Commands

```bash
# Terminal 1
npm install firebase-tools && firebase emulators:start --only auth

# Terminal 2 (new terminal)
cd api && pnpm dev

# Terminal 3 (new terminal)
cd web && pnpm dev

# Then visit: http://localhost:3000/signup
```

---

## ✅ Success Checklist

After running all three, you should see:

**Terminal 1**:
```
✓ Auth Emulator running on http://localhost:9099
```

**Terminal 2**:
```
Server is running on http://localhost:5000
```

**Terminal 3**:
```
▲ Next.js X.X.X ready on http://localhost:3000
```

**Web Console (F12)**:
```
🔥 Firebase Emulator connected (port 9099)
```

**Browser**:
- Visit http://localhost:3000/signup
- Form loads without errors
- Can fill and submit

---

## 🔍 Monitoring

### Check Services Running

```bash
# In separate terminal
curl http://localhost:3000
curl http://localhost:5000
curl http://localhost:9099
```

All three should respond (no "refused connection" errors)

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port already in use | Kill process: `lsof -ti:9099,5000,3000 \| xargs kill -9` |
| Firebase CLI not found | Install: `npm install -g firebase-tools` |
| Emulator won't start | Check Node.js version: `node --version` (need v14+) |
| Still getting auth error | Make sure all 3 services are running and emulator is connected |

---

## 📊 Service Ports

| Service | Port | URL |
|---------|------|-----|
| Firebase Emulator | 9099 | http://localhost:9099 |
| API Server | 5000 | http://localhost:5000 |
| Web Server (Next.js) | 3000 | http://localhost:3000 |

---

## 📋 Next Steps

1. **Right Now**: Start the three terminals above
2. **Test**: Visit http://localhost:3000/signup and sign up
3. **Verify**: Should redirect to dashboard without auth errors
4. **Develop**: Make changes and test locally
5. **Later**: When deploying, add localhost:3000 to Firebase Console (optional - emulator auto-fallback handles this)

---

## 🎉 You're Ready!

Everything is configured. Just start the services and test! ✅

**Estimated time to working authentication: 5 minutes ⏱️**

---

*Created: February 9, 2026*
