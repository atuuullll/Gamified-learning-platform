# Full Project Testing Guide

## Prerequisites
- Node.js v18+ 
- npm or pnpm
- Two terminal windows

## Step 1: Install Dependencies

### Backend
```bash
cd api
npm install
```

### Frontend  
```bash
cd web
npm install
```

## Step 2: Configure Environment

### Backend Configuration
```bash
cd api
# Copy the sample env file
cp .env.sample .env

# Edit .env with your credentials
# GEMINI_API_KEY=your_key_here
# CLOUDINARY_API_SECRET=your_secret
# PORT=5000
# NODE_ENV=development
```

## Step 3: Run the Servers

### Terminal 1 - Backend (Express.js)
```bash
cd api
npm run dev
```

**Expected Output:**
```
Server is running on http://localhost:5000
```

### Terminal 2 - Frontend (Next.js)
```bash
cd web
npm run dev
```

**Expected Output:**
```
▲ Next.js 14.x.x
- Local:        http://localhost:3000
```

## Step 4: Test the Application

### Open Browser
Navigate to: `http://localhost:3000`

### Test Flow

#### 1. Sign Up
- Click "Start Learning Now" button
- Enter email and password
- Click sign up
- Should redirect to onboarding

#### 2. Onboarding
- Select your grade (1-12)
- Click "Get Started"
- Should redirect to dashboard

#### 3. Dashboard
- Should show welcome message
- Display level and XP
- Show available subjects and missions
- Click on a subject to see chapters

#### 4. Community
- Click "Community" in navbar
- Create a new post
- Like/dislike posts
- Add replies to posts

#### 5. Profile & Logout
- Dashboard shows your profile info
- Click "Logout" button
- Should redirect to home page

### Test API Endpoints Directly

#### Backend Health Check
```bash
curl http://localhost:5000
# Response: Backend API is Running with File Persistence!
```

#### Get Subjects
```bash
curl http://localhost:5000/api/v1/content/subjects
# Returns: List of subjects
```

#### Get Posts
```bash
curl http://localhost:5000/api/v1/community/posts
# Returns: List of community posts
```

## Troubleshooting

### Backend Not Starting
```bash
# Check if port 5000 is in use
# Windows:
netstat -ano | findstr :5000

# Linux/Mac:
lsof -i :5000

# Kill process (if needed)
# Windows: taskkill /PID <PID> /F
# Linux/Mac: kill -9 <PID>
```

### Frontend Build Error
```bash
# Clear Next.js cache
cd web
rm -rf .next
npm run dev
```

### API Connection Error
Make sure both servers are running and `.env` has correct API_URL:
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Missing Dependencies
```bash
# Reinstall all dependencies
rm -rf node_modules
npm install
```

### Database Issues
The app uses file-based database stored in `/api/src/db/data.json`
- Check file permissions
- Delete file to reset to initial state
- File locks are in `/api/src/db/data.json.lock`

## Development Commands

### Backend
```bash
npm run dev          # Development with auto-reload
npm run build        # Build for production
npm start            # Run production build
```

### Frontend
```bash
npm run dev          # Development with hot-reload
npm run build        # Build for production
npm start            # Run production build
npm run lint         # Run ESLint
```

## File Database

The project uses a file-based database for development:
- **Location:** `/api/src/db/data.json`
- **Format:** JSON
- **Contains:** Users, Posts, Subjects, Chapters, Missions

To reset the database, delete `/api/src/db/data.json` and restart the server.

## API Documentation

### Auth Endpoints
- `POST /api/v1/auth/user/signup` - Register user
- `POST /api/v1/auth/user/signin` - Login user
- `GET /api/v1/auth/user/session` - Get current session
- `POST /api/v1/auth/user/logout` - Logout
- `POST /api/v1/auth/user/onboarding` - Complete onboarding

### Content Endpoints
- `GET /api/v1/content/subjects` - Get all subjects
- `GET /api/v1/content/me/subjects` - Get user's subjects
- `GET /api/v1/content/missions` - Get all missions
- `GET /api/v1/content/subjects/:id/chapters` - Get chapters
- `GET /api/v1/content/chapters/:id/missions` - Get missions
- `GET /api/v1/content/missions/:id` - Get mission details
- `POST /api/v1/content/generate-mission` - Generate AI mission

### Community Endpoints
- `GET /api/v1/community/posts` - Get all posts
- `POST /api/v1/community/posts` - Create post
- `GET /api/v1/community/posts/:id` - Get post details
- `POST /api/v1/community/posts/:id/upvote` - Upvote post
- `POST /api/v1/community/posts/:id/downvote` - Downvote post
- `GET /api/v1/community/posts/:id/replies` - Get replies
- `POST /api/v1/community/posts/:id/replies` - Add reply
- `GET /api/v1/community/cloudinary/signature` - Get upload signature

## Performance Monitoring

### Backend Logs
Check the terminal running `npm run dev` in the `api` folder for:
- Request logs
- Error messages
- Database operations
- Rate limiting info

### Frontend Logs
Check the browser console (F12) for:
- Component render logs
- API call logs
- Validation errors
- Toast notifications

## Next Steps

After successful testing:
1. Review code in `/api/src` and `/web/app`
2. Check type definitions in `/api/src/types.ts`
3. Review security middleware in `/api/src/middleware/security.ts`
4. Read detailed documentation in `DETAILED_ISSUES_ANALYSIS.md`

---

**All systems ready for testing!** 🚀
