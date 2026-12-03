import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { firebaseConfig } from '../constants/firebaseConfig';

let app: FirebaseApp | undefined;
let db: Firestore | undefined;

try {
  // Prevent double initialization in hot-reload environments
  if (getApps().length === 0) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }
  
  db = getFirestore(app);
  console.log("Firebase initialized successfully");
} catch (error) {
  console.warn("Failed to initialize Firebase:", error);
  // db remains undefined, app handles this gracefully
}

export { db };
