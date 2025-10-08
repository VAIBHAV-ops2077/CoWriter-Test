# 🔥 Firebase Authentication Setup Guide

## ⚠️ CRITICAL: Enable Firebase Authentication

The error `Firebase: Error (auth/configuration-not-found)` means that **Firebase Authentication is NOT enabled** in your Firebase project.

Your API keys are correct, but the Authentication service itself needs to be activated in the Firebase Console.

## 📋 Step-by-Step Instructions

### 1. Go to Firebase Console
Visit: **https://console.firebase.google.com/project/cowriter-52114/authentication**

### 2. Enable Authentication Service
- If you see a **"Get started"** button, click it
- This will initialize the Authentication service for your project

### 3. Enable Sign-in Methods

#### Email/Password Authentication:
1. Click on the **"Sign-in method"** tab
2. Find **"Email/Password"** in the list
3. Click on it
4. Toggle **"Enable"** to ON
5. Click **"Save"**

#### Google Authentication (Optional):
1. Click on **"Google"** in the sign-in providers list
2. Toggle **"Enable"** to ON
3. Select a **Project support email** from the dropdown
4. Click **"Save"**

#### GitHub Authentication (Optional):
1. Click on **"GitHub"** in the sign-in providers list
2. Toggle **"Enable"** to ON
3. You'll need to create a GitHub OAuth app:
   - Go to https://github.com/settings/developers
   - Click "New OAuth App"
   - Fill in:
     - Application name: `CoWriter`
     - Homepage URL: `http://localhost:3000`
     - Authorization callback URL: `https://cowriter-52114.firebaseapp.com/__/auth/handler`
   - Copy the Client ID and Client Secret to Firebase
4. Click **"Save"**

### 4. Verify Setup
After enabling authentication:
1. Refresh your application at http://localhost:3000
2. The error should be gone
3. Try signing up with an email and password
4. Check the Firebase Console > Authentication > Users to see your new user

## 🔍 Current Configuration

Your Firebase project is correctly configured with:
- ✅ **API Key**: AIzaSyBMhJXeDuf2qujs379XG_P9cLGAYs2ieA8
- ✅ **Project ID**: cowriter-52114
- ✅ **Auth Domain**: cowriter-52114.firebaseapp.com
- ⚠️ **Authentication Service**: NOT ENABLED (this is the issue)

## 🚨 Common Issues

### Issue: "auth/configuration-not-found"
**Solution**: Enable Authentication in Firebase Console (follow steps above)

### Issue: "auth/unauthorized-domain"
**Solution**: 
1. Go to Firebase Console > Authentication > Settings > Authorized domains
2. Add `localhost` to the list

### Issue: Google/GitHub sign-in not working
**Solution**: Make sure you've enabled these providers in the Sign-in method tab

## 📞 Still Having Issues?

If you've followed all steps and still see errors:
1. Clear browser cache and reload
2. Check browser console for detailed error messages
3. Verify your Firebase project settings
4. Make sure you're logged into the correct Firebase account

## ✅ Success Checklist

- [ ] Visited Firebase Console
- [ ] Clicked "Get started" to enable Authentication
- [ ] Enabled Email/Password sign-in method
- [ ] (Optional) Enabled Google sign-in method
- [ ] (Optional) Enabled GitHub sign-in method
- [ ] Refreshed the application
- [ ] Successfully created a test account

---

**Direct Link**: https://console.firebase.google.com/project/cowriter-52114/authentication/providers
