// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth"; // <--- Added this
import { getFirestore } from "firebase/firestore";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC7M0GMWySmuNvqw1iMkMgBF204NbvZEVM",
  authDomain: "quiz-app-175b6.firebaseapp.com",
  databaseURL: "https://quiz-app-175b6-default-rtdb.firebaseio.com/",
  projectId: "quiz-app-175b6",
  storageBucket: "quiz-app-175b6.firebasestorage.app",
  messagingSenderId: "770230433640",
  appId: "1:770230433640:web:ce843be94feb87fa1088dd",
  measurementId: "G-1V1W1J8NMD"
};

// 1. Initialize Firebase
const app = initializeApp(firebaseConfig);

// 2. Initialize and Export Services
// These are the variables your Login/Signup screens are looking for!
export const auth = getAuth(app);
export const db = getFirestore(app);