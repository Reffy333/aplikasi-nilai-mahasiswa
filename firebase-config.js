// Import Firebase SDK
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// Import Firestore (untuk database)
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAthOsjmV69dZ0SHfFHwqz9WgEeCYUFhhA",
  authDomain: "input-nilai-mahasiswa-76dd4.firebaseapp.com",
  projectId: "input-nilai-mahasiswa-76dd4",
  storageBucket: "input-nilai-mahasiswa-76dd4.firebasestorage.app",
  messagingSenderId: "923657878551",
  appId: "1:923657878551:web:1879b5eec02232a8b23052",
  measurementId: "G-H02D2DM40S"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Firestore Database (bukan Realtime Database)
export const db = getFirestore(app);