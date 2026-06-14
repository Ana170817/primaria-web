import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDTPDzbr_bmgHsroLE6Dsfo5F2khRajHnc",
  authDomain: "proyecto-practicas-dbc1e.firebaseapp.com",
  projectId: "proyecto-practicas-dbc1e",
  storageBucket: "proyecto-practicas-dbc1e.firebasestorage.app",
  messagingSenderId: "79775421784",
  appId: "1:79775421784:web:e0f73d17e0b0f13f0cc12d",
  measurementId: "G-19C2M4WRPZ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;