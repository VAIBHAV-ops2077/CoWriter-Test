# 🔐 Admin Dashboard Setup Guide

## 🎯 Overview

A secure admin dashboard has been added to your CoWriter collaborative notes app. This dashboard provides administrative oversight and management capabilities with full security restrictions.

---

## 🔧 Features Implemented

### ✅ **Secure Access Control**
- Admin-only access based on email authentication
- Automatic redirect for non-admin users
- Email validation: `youremail@gmail.com`

### ✅ **Dashboard Analytics**
- **Total Notes**: Real-time count of all notes
- **Notes This Week**: New notes created in the last 7 days
- **Real-time Data**: Live updates via Firestore subscriptions

### ✅ **Notes Management**
- **View All Notes**: Table view with pagination
- **Search Functionality**: Search by title, content, or creator
- **Delete Notes**: Admin-only note deletion with confirmation
- **Preview Content**: Quick view of note content
- **Collaborator Info**: See how many users have access to each note

### ✅ **Security Features**
- **Admin Button Visibility**: Only visible to admin users
- **Route Protection**: `/admin` route automatically redirects non-admin users
- **Firestore Rules**: Admin-specific delete permissions
- **Confirmation Dialogs**: Prevent accidental deletions

---

## 🚀 How to Use

### 1. **Update Admin Email**
Replace `youremail@gmail.com` with your actual admin email in these files:
- `/src/hooks/useAdminAuth.ts` (line 4)
- `/src/app/admin/page.tsx` (imported from hook)
- `/firestore.rules` (line 6)

### 2. **Deploy Firestore Rules**
```bash
firebase deploy --only firestore:rules
```

### 3. **Access the Dashboard**
1. **Sign in** with your admin email
2. Look for the **purple "Admin Dashboard"** button in the top-right navigation
3. Click to access the admin panel at `/admin`

### 4. **Dashboard Navigation**
- **Stats Cards**: View key metrics at the top
- **Search Bar**: Filter notes by content or creator
- **Notes Table**: Manage all notes with actions
- **Delete Confirmation**: Always confirms before deletion

---

## 🔐 Security Implementation

### **Route Protection**
```typescript
// Automatic redirect for non-admin users
useEffect(() => {
  if (!loading && !isAdmin) {
    router.push('/');
    return;
  }
}, [isAdmin, loading, router]);
```

### **Button Visibility**
```tsx
{/* Only shows for admin users */}
{isAdmin && (
  <Link href="/admin" className="admin-button">
    <Shield className="h-4 w-4" />
    Admin Dashboard
  </Link>
)}
```

### **Firestore Rules**
```javascript
// Admin can delete notes, regular users cannot
match /notes/{noteId} {
  allow read: if true;
  allow create, update: if request.auth != null;
  allow delete: if isAdmin(); // Admin only
}
```

---

## 📍 Files Modified/Created

### **New Files**
- `src/app/admin/page.tsx` - Main admin dashboard
- `src/hooks/useAdminAuth.ts` - Admin authentication utility
- `src/services/adminServices.ts` - Admin-specific Firestore operations

### **Modified Files**
- `src/app/page.tsx` - Added admin button to homepage
- `src/app/prompt/page.tsx` - Added admin button to prompt page
- `src/app/notes/[noteId]/page.tsx` - Added admin button to notes page
- `firestore.rules` - Added admin permissions

---

## 🎨 UI Design

### **Color Scheme**
- **Admin Buttons**: Purple theme (`bg-purple-500/20`, `text-purple-300`)
- **Dashboard**: Dark gradient background with glassmorphism cards
- **Icons**: Lucide React icons for consistency

### **Layout**
- **Header**: Admin branding with user info and navigation
- **Stats Grid**: 4-column metric cards (responsive)
- **Notes Table**: Sortable table with search and actions
- **Confirmation Modals**: Prevent accidental actions

---

## 🔧 Customization Options

### **Change Admin Email**
1. Update `ADMIN_EMAIL` in `/src/hooks/useAdminAuth.ts`
2. Update email in `/firestore.rules`
3. Deploy rules: `firebase deploy --only firestore:rules`

### **Add Multiple Admins**
Update the `isAdmin()` function in Firestore rules:
```javascript
function isAdmin() {
  return request.auth != null && 
    (request.auth.token.email == 'admin1@gmail.com' ||
     request.auth.token.email == 'admin2@gmail.com');
}
```

### **Modify Dashboard Layout**
- Edit `src/app/admin/page.tsx`
- Adjust stats cards, add new metrics
- Customize table columns or add new management features

---

## 🚨 Important Security Notes

### **⚠️ Critical Security**
1. **Never hardcode admin emails in client-side code for production**
2. **Always use Firestore Rules for server-side validation**
3. **Consider using Firebase Admin SDK for production admin features**

### **🔒 Production Recommendations**
1. **Add admin roles collection in Firestore**
2. **Implement admin invite system**
3. **Add audit logging for admin actions**
4. **Set up monitoring and alerts**

---

## 🏃 Quick Start Checklist

- [ ] Update admin email in `useAdminAuth.ts`
- [ ] Update admin email in `firestore.rules`
- [ ] Deploy Firestore rules: `firebase deploy --only firestore:rules`
- [ ] Sign in with admin email
- [ ] Access `/admin` route
- [ ] Test note deletion functionality
- [ ] Verify non-admin users cannot access dashboard

---

## 🛠️ Troubleshooting

### **Issue**: Admin button not showing
**Solution**: Verify you're signed in with the exact admin email

### **Issue**: Cannot delete notes
**Solution**: Check Firestore rules are deployed and admin email matches

### **Issue**: Permission denied on `/admin`
**Solution**: Ensure admin email is correctly set in both client and rules

### **Issue**: Dashboard not loading
**Solution**: Check browser console for errors, verify Firebase connection

---

## 📞 Support

The admin dashboard integrates seamlessly with your existing CoWriter app. All existing functionality remains unchanged while adding powerful administrative capabilities.

**Dashboard URL**: `https://yourapp.vercel.app/admin`
**Access**: Only visible to admin users after authentication

---

## ✨ Next Steps

Consider adding these advanced features:
- **User management**: View and manage user accounts
- **Analytics dashboard**: Usage statistics and trends
- **Content moderation**: Flag and review inappropriate content
- **Backup/Export**: Download notes data
- **System settings**: Configure app-wide settings

Your collaborative notes app now has enterprise-level administrative capabilities! 🎉
