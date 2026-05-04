import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "airesumeanayl.firebaseapp.com",
  projectId: "airesumeanayl",
  storageBucket: "airesumeanayl.firebasestorage.app",
  messagingSenderId: "265508495315",
  appId: "1:265508495315:web:efe5ba9c5e28438e4b5926",
  measurementId: "G-7FF9MKPM83"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };
