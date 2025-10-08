# Firebase Authentication Setup Guide

## 🔥 Firebase Setup Instructions

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter your project name (e.g., "cowrite-app")
4. Configure Google Analytics (optional)
5. Click "Create project"

### 2. Enable Authentication

1. In your Firebase project, go to **Authentication** in the left sidebar
2. Click **Get started**
3. Go to the **Sign-in method** tab
4. Enable the following providers:
   - **Email/Password**: Click and toggle "Enable"
   - **Google**: Click, toggle "Enable", and add your project support email
   - **GitHub**: Click, toggle "Enable", and add your GitHub OAuth app credentials

### 3. Configure Web App

1. In Project Overview, click the **Web** icon (`</>`)
2. Register your app with a nickname (e.g., "cowrite-web")
3. Copy the Firebase configuration object

### 4. Environment Variables

1. Copy `.env.local.example` to `.env.local`
2. Replace the placeholder values with your Firebase config:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_actual_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_actual_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_actual_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_actual_app_id
NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=your_actual_measurement_id
```

### 5. GitHub OAuth Setup (for GitHub sign-in)

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Fill in the details:
   - **Application name**: CoWrite
   - **Homepage URL**: `http://localhost:3000` (for development)
   - **Authorization callback URL**: `https://your_project_id.firebaseapp.com/__/auth/handler`
4. Copy the Client ID and Client Secret
5. In Firebase Console > Authentication > Sign-in method > GitHub:
   - Paste the Client ID and Client Secret
   - Copy the redirect URL and add it to your GitHub OAuth app

## 🚀 Features Implemented

✅ **Email/Password Registration**
- Form validation
- Error handling
- Loading states

✅ **Social Authentication**
- Google Sign-in
- GitHub Sign-in

✅ **User Management**
- Authentication context
- User state management
- Auto sign-in detection

✅ **Security**
- Environment variables for sensitive data
- Proper error handling
- Form validation

## 🎯 How It Works

1. **Sign Up Flow**: Users can create accounts with email/password
2. **Social Sign-In**: One-click sign-in with Google or GitHub
3. **Authentication State**: App automatically detects signed-in users
4. **Error Handling**: User-friendly error messages for common issues

## 🔧 Development

After setting up Firebase and environment variables:

```bash
npm run dev
```

The signup form will now:
- Create real user accounts in Firebase
- Handle authentication errors gracefully
- Support social sign-in providers
- Maintain user session state

## 📝 Next Steps

- Add password reset functionality
- Implement email verification
- Add user profile management
- Set up Firestore for user data storage
