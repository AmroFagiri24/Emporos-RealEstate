import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDDFbCJW5rYkzPBbXuZlsj0l3AbG7OvN64",
  authDomain: "emporos-realestate.firebaseapp.com",
  projectId: "emporos-realestate",
  storageBucket: "emporos-realestate.firebasestorage.app",
  messagingSenderId: "638416134187",
  appId: "1:638416134187:web:2b54a72b8c3df8d2e1ca6e",
  measurementId: "G-6F2BS4QMTF"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;