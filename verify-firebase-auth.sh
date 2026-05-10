#!/bin/bash

# Firebase Auth Configuration Verification Script
# Usage: bash verify-firebase-auth.sh

echo "================================"
echo "🔍 Firebase Auth Verification"
echo "================================"
echo ""

# Check 1: Verify dev server is running
echo "1️⃣  Checking development server..."
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "✅ Web server running on http://localhost:3000"
else
    echo "❌ Web server NOT running on http://localhost:3000"
    echo "   Start with: cd web && pnpm dev"
fi
echo ""

# Check 2: Verify API server is running
echo "2️⃣  Checking API server..."
if curl -s http://localhost:5000 > /dev/null 2>&1; then
    echo "✅ API server running on http://localhost:5000"
else
    echo "❌ API server NOT running on http://localhost:5000"
    echo "   Start with: cd api && pnpm dev"
fi
echo ""

# Check 3: Verify Firebase configuration exists
echo "3️⃣  Checking Firebase configuration..."
if grep -q "firebaseConfig" web/src/lib/firebase/client.ts; then
    echo "✅ Firebase config found in web/src/lib/firebase/client.ts"
    FIREBASE_PROJECT=$(grep "NEXT_PUBLIC_FIREBASE_PROJECT_ID" web/.env.local 2>/dev/null | cut -d'=' -f2)
    echo "   Project ID: ${FIREBASE_PROJECT:-not configured in web/.env.local}"
else
    echo "❌ Firebase config NOT found"
fi
echo ""

# Check 4: Verify environment variables (API)
echo "4️⃣  Checking API environment variables..."
if [ -f "api/.env" ]; then
    ENV_COUNT=$(grep -c "FIREBASE_" api/.env || true)
    if [ "$ENV_COUNT" -ge 5 ]; then
        echo "✅ API .env file configured with $ENV_COUNT Firebase variables"
    else
        echo "⚠️  API .env has only $ENV_COUNT Firebase variables (expected 10+)"
    fi
else
    echo "❌ API .env file not found"
    echo "   Create it using the setup guide"
fi
echo ""

# Check 5: Verify authentication endpoints
echo "5️⃣  Checking authentication API endpoints..."
ENDPOINTS=("signup" "signin" "session")
for endpoint in "${ENDPOINTS[@]}"; do
    if grep -q "'/user/$endpoint'" api/src/routes/auth.routes.ts; then
        echo "✅ /api/v1/auth/user/$endpoint endpoint exists"
    else
        echo "❌ /api/v1/auth/user/$endpoint endpoint missing"
    fi
done
echo ""

# Check 6: Browser console instructions
echo "6️⃣  Testing in Browser..."
echo "   1. Open http://localhost:3000/signup"
echo "   2. Open DevTools (F12) → Console tab"
echo "   3. Try to sign up"
echo "   4. Look for error messages"
echo "   5. If you see 'auth/unauthorized-domain':"
echo "      → Add localhost to Firebase Console → Authentication → Authorized domains"
echo ""

echo "================================"
echo "📋 Quick Fixes to Try:"
echo "================================"
echo ""
echo "❌ auth/unauthorized-domain error?"
echo "   → https://console.firebase.google.com/"
echo "   → Authentication → Settings → Authorized domains"
echo "   → Add: localhost, 127.0.0.1, localhost:3000"
echo ""
echo "❌ CORS error?"
echo "   → Check CORS_ORIGINS in api/.env"
echo "   → Ensure http://localhost:3000 is listed"
echo ""
echo "❌ Network error?"
echo "   → Verify both servers are running"
echo "   → Check browser console for details"
echo ""
echo "================================"
echo "✅ Next Steps:"
echo "================================"
echo ""
echo "1. Check your browser's DevTools (F12) Console for exact error"
echo "2. Read the troubleshooting guide:"
echo "   cat FIREBASE_AUTH_TROUBLESHOOTING.md"
echo "3. Verify Firebase Console settings"
echo "4. Clear browser cache and try again"
echo ""
