// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, connectAuthEmulator } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCEf1POiqCYaccGHZjMum0OPfUnREHfnrw",
  authDomain: "cowriter-test-474aa.firebaseapp.com",
  projectId: "cowriter-test-474aa",
  storageBucket: "cowriter-test-474aa.firebasestorage.app",
  messagingSenderId: "715630356501",
  appId: "1:715630356501:web:b2a3af0192795ac472c61c",
  measurementId: "G-LB8XEY1VXR"
};

// Initialize Firebase only if it hasn't been initialized already
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

// Initialize Analytics (only in browser environment)
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

// Log initialization status
if (typeof window !== 'undefined') {
  console.log('🔥 Firebase initialized:', {
    projectId: firebaseConfig.projectId,
    authDomain: firebaseConfig.authDomain,
  });
}

export default app;
