'use client';

import { useEffect, useState } from 'react';
import { auth } from '@/lib/firebase';

export default function FirebaseTest() {
  const [connectionStatus, setConnectionStatus] = useState<string>('Testing...');

  useEffect(() => {
    try {
      // Test Firebase auth initialization
      if (auth) {
        setConnectionStatus('✅ Firebase Auth connected successfully!');
        console.log('Firebase Auth Config:', {
          apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY ? '✅ Set' : '❌ Missing',
          authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ? '✅ Set' : '❌ Missing',
          projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ? '✅ Set' : '❌ Missing',
        });
      } else {
        setConnectionStatus('❌ Firebase Auth initialization failed');
      }
    } catch (error) {
      setConnectionStatus(`❌ Error: ${error}`);
      console.error('Firebase connection error:', error);
    }
  }, []);

  return (
    <div className="fixed top-4 right-4 bg-black/50 text-white p-3 rounded-lg backdrop-blur-sm z-50">
      <div className="text-sm font-mono">
        Firebase Status: {connectionStatus}
      </div>
    </div>
  );
}
