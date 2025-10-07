// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA_p7fVxBM8t5vSoR20zPxHjuAvnFlHysA",
  authDomain: "jvcomision94235.firebaseapp.com",
  projectId: "jvcomision94235",
  storageBucket: "jvcomision94235.firebasestorage.app",
  messagingSenderId: "914665223943",
  appId: "1:914665223943:web:47cb84fe369a8c878937a2",
  measurementId: "G-8N3CN4WYPP"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);