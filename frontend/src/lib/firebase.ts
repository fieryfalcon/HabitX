import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBFOLWFGseegX4GmWEv8DATlD-VP3BfTO0",
  authDomain: "habitx-7cfda.firebaseapp.com",
  projectId: "habitx-7cfda",
  storageBucket: "habitx-7cfda.firebasestorage.app",
  messagingSenderId: "311593206831",
  appId: "1:311593206831:web:3cdc025d7b6f6e011f72da",
  measurementId: "G-41W4QM8T0Q"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

let analytics;
if (typeof window !== 'undefined') {
  analytics = getAnalytics(app);
}

export { analytics };