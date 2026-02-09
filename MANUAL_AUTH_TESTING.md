# Authentication System - Manual Testing Guide

## Quick Start

Both servers are running:
- **API**: http://localhost:5000
- **Web**: http://localhost:3001

---

## Test Signup Flow

### Step 1: Visit Signup Page
```
Open: http://localhost:3001/signup
```

### Step 2: Test Email/Password Signup
1. Enter display name (e.g., "John Doe")
2. Enter email (e.g., "john@example.com")
3. Enter password (min 6 characters)
4. Click "Create Account"

**Expected Result:**
- Account created in Firebase
- User synced to backend database
- Redirected to `/dashboard`
- Browser console should show no errors

### Step 3: Test Google Sign-In (Signup)
1. Click "Continue with Google"
2. Select Google account
3. Grant permissions if prompted

**Expected Result:**
- Google account linked to Firebase
- User created in backend via lazy creation
- Redirected to `/dashboard`

---

## Test Signin Flow

### Step 1: Visit Signin Page
```
Open: http://localhost:3001/signin
```

### Step 2: Test Email/Password Signin
1. Enter the email from signup (e.g., "john@example.com")
2. Enter the password from signup
3. Click "Start Learning"

**Expected Result:**
- Authenticated via Firebase
- User data retrieved from backend
- Redirected to `/dashboard`
- Session shows user as authenticated

### Step 3: Test Google Sign-In (Signin)
1. Click "Continue with Google"
2. Select the same Google account used during signup
3. Grant permissions if prompted

**Expected Result:**
- Authenticated via Google OAuth
- User data retrieved from backend
- Redirected to `/dashboard`

---

## Test Session Persistence

### Step 1: After Signing In
```
Open: http://localhost:3001/dashboard
```

### Step 2: Verify User is Logged In
- Dashboard should display user profile
- Navigation bar should show user options
- User data should be available across pages

### Step 3: Refresh Page
- User should remain logged in (Firebase persistence)
- Session should be maintained

---

## API Endpoint Testing (Curl)

### Create New User
```bash
curl -X POST http://localhost:5000/api/v1/auth/user/signup \
  -H "Content-Type: application/json" \
  -d '{
    "uid": "firebase-uid-123",
    "email": "newuser@example.com",
    "displayName": "New User"
  }'
```

### Signin User
```bash
curl -X POST http://localhost:5000/api/v1/auth/user/signin \
  -H "Content-Type: application/json" \
  -d '{
    "uid": "firebase-uid-123",
    "email": "newuser@example.com"
  }'
```

### Get Session
```bash
curl -X GET http://localhost:5000/api/v1/auth/user/session \
  -H "x-user-id: firebase-uid-123"
```

### Complete Onboarding
```bash
curl -X POST http://localhost:5000/api/v1/auth/user/onboarding \
  -H "Content-Type: application/json" \
  -H "x-user-id: firebase-uid-123" \
  -d '{"grade": 10}'
```

---

## Error Scenarios to Test

### ❌ Invalid Email (Signup)
**Input:** `invalid-email`
**Expected:** Validation error message

### ❌ Missing Password (Signup)
**Input:** Empty password field
**Expected:** "Password is required" error from Firebase

### ❌ Invalid Credentials (Signin)
**Input:** Wrong password
**Expected:** "The password is invalid" error from Firebase

### ❌ User Not Found (Signin)
**Input:** Non-existent email
**Expected:** "There is no user record this email" error from Firebase

### ❌ Invalid Grade (Onboarding)
```bash
curl -X POST http://localhost:5000/api/v1/auth/user/onboarding \
  -H "Content-Type: application/json" \
  -H "x-user-id: test-user" \
  -d '{"grade": 15}'
```
**Expected:** "grade must be between 1 and 12" error

### ❌ Missing x-user-id (Session)
```bash
curl -X GET http://localhost:5000/api/v1/auth/user/session
```
**Expected:** `{"message": {"isAuthenticated": false}}`

---

## Browser DevTools Debugging

### Step 1: Open DevTools (F12)
- Go to **Console** tab to see JavaScript errors
- Go to **Network** tab to monitor API calls
- Go to **Application** > **Local Storage** to see Firebase tokens

### Step 2: Check for Auth Errors
Monitor these API calls:
- `POST /api/v1/auth/user/signup` (signup page)
- `POST /api/v1/auth/user/signin` (signin page)
- `GET /api/v1/auth/user/session` (session check)

### Step 3: Verify Firebase Integration
- Check Local Storage for `firebase:authUser:...`
- Check if Firebase initialization successful in console

---

## Common Issues & Solutions

### Issue: "Cannot access dashboard after signup"
**Solution:**
1. Check browser console for errors
2. Verify API is running (`http://localhost:5000`)
3. Check network tab for failed API calls
4. Ensure Firebase config is correct

### Issue: "Google Sign-In not working"
**Solution:**
1. Check if you have Google OAuth enabled in Firebase Console
2. Add `localhost:3001` to authorized redirect URIs
3. Try clearing browser cache/cookies
4. Check console for Google auth errors

### Issue: "User already exists"
**Solution:**
- This is expected if signup with same email twice
- Try with a new email address

### Issue: "x-user-id header not found"
**Solution:**
- API interceptor in `api.ts` adds this header automatically
- Make sure Firebase user is authenticated before making API calls
- Check that Firebase login is successful

---

## Testing Checklist

- [ ] Signup with email/password works
- [ ] Signup with Google OAuth works
- [ ] Signin with email/password works
- [ ] Signin with Google OAuth works
- [ ] Session persists after refresh
- [ ] User can complete onboarding
- [ ] Dashboard displays user information
- [ ] Logout clears session (if implemented)
- [ ] Error messages display correctly
- [ ] Invalid inputs are rejected
- [ ] API endpoints respond with correct status codes
- [ ] No JavaScript errors in console

---

## Status Summary

✅ **All authentication features are working and ready for testing.**

Start with the signup page and work through each flow to verify everything is functioning correctly.
