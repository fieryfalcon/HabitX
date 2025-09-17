# HabitX - Firebase Authentication Web App

A full-stack web application with Node.js backend and Next.js frontend, featuring Firebase authentication with Google OAuth.

## Features

- **Firebase Authentication**: Google OAuth sign-in
- **Token Management**: JWT tokens with automatic refresh
- **User Management**: Automatic user creation in Firestore
- **Secure Backend**: Firebase Admin SDK for token verification
- **Modern Frontend**: Next.js with TypeScript and Tailwind CSS
- **Cookie-based Authentication**: Secure HTTP-only cookies

## Project Structure

```
HabitX/
├── backend/                 # Node.js Express server
│   ├── server.js           # Main server file
│   ├── serviceAccount.json # Firebase admin credentials
│   ├── .env               # Environment variables
│   └── package.json       # Backend dependencies
├── frontend/               # Next.js React app
│   ├── src/
│   │   ├── app/           # App router pages
│   │   ├── components/    # React components
│   │   ├── context/       # Auth context
│   │   └── lib/           # Firebase config & auth utils
│   └── package.json       # Frontend dependencies
└── README.md              # This file
```

## Quick Start

### 1. Start the Backend Server

```bash
cd backend
npm start
```

The server will run on `http://localhost:5000`

### 2. Start the Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:3000`

## How It Works

### Authentication Flow

1. **User clicks "Sign in with Google"** on the frontend
2. **Firebase handles Google OAuth** and returns an ID token
3. **Frontend sends ID token** to backend `/api/auth/verify` endpoint
4. **Backend verifies the token** using Firebase Admin SDK
5. **Backend creates/updates user** in Firestore `users` collection
6. **Backend generates JWT tokens** (access & refresh) and sends them as HTTP-only cookies
7. **Frontend redirects** to dashboard with user data

### User Data Structure

When a user signs in, the following data is stored in Firestore:

```json
{
  "uid": "firebase-user-id",
  "email": "user@example.com",
  "displayName": "User Name",
  "photoURL": "https://...",
  "firstLoginTime": "2024-01-01T00:00:00Z",
  "premium": false,
  "createdAt": "2024-01-01T00:00:00Z"
}
```

### API Endpoints

- `POST /api/auth/verify` - Verify Firebase ID token and create/login user
- `GET /api/user/profile` - Get user profile (requires authentication)
- `POST /api/auth/refresh` - Refresh access token using refresh token
- `POST /api/auth/logout` - Clear authentication cookies

### Environment Variables

Backend `.env` file:
```
PORT=5000
JWT_SECRET=your-jwt-secret-key-here
FRONTEND_URL=http://localhost:3000
```

## Security Features

- **HTTP-only cookies** prevent XSS attacks
- **Firebase Admin SDK** verifies tokens server-side
- **JWT token expiration** (15 minutes for access, 7 days for refresh)
- **CORS protection** with credential support
- **Secure cookie settings** for production

## Development

### Backend Dependencies

- `express` - Web framework
- `firebase-admin` - Firebase Admin SDK
- `jsonwebtoken` - JWT token generation
- `cors` - Cross-origin resource sharing
- `cookie-parser` - Cookie parsing middleware
- `dotenv` - Environment variable loading

### Frontend Dependencies

- `next` - React framework
- `firebase` - Firebase client SDK
- `js-cookie` - Cookie management
- `tailwindcss` - CSS framework
- `typescript` - Type safety

## Firebase Configuration

The app uses the following Firebase services:
- **Authentication** - Google OAuth provider
- **Firestore** - User data storage
- **Admin SDK** - Server-side token verification

## Production Deployment

1. Update `FRONTEND_URL` in backend `.env`
2. Set `NODE_ENV=production` in backend
3. Configure secure cookie settings
4. Deploy both backend and frontend to your hosting service
5. Update Firebase Auth domain settings

## Troubleshooting

1. **CORS errors**: Check `FRONTEND_URL` in backend `.env`
2. **Firebase errors**: Verify `serviceAccount.json` and Firebase config
3. **Cookie issues**: Ensure both servers are running and accessible
4. **Token verification**: Check JWT secret and Firebase project ID