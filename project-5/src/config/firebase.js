// 1. Import the necessary functions
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";  // ✅ correct

// 2. Define your Firebase project configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY_GOES_HERE",
  authDomain: "contact-app-199f6.firebaseapp.com",
  projectId: "contact-app-199f6",
  storageBucket: "contact-app-199f6.appspot.com",
  messagingSenderId: "613479268834",
  appId: "1:613479268834:web:cbfc25dcb1fb34fd1c39bb",
};

// 3. Initialize Firebase
const app = initializeApp(firebaseConfig);

// 4. Initialize Firestore
export const db = getFirestore(app);
