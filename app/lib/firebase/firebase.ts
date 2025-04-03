// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAXy2pfBEMz0EFOUwtaLh9r_NhKKp0FoiE",
  authDomain: "unifacturas-global.firebaseapp.com",
  projectId: "unifacturas-global",
  storageBucket: "unifacturas-global.firebasestorage.app",
  messagingSenderId: "340980322183",
  appId: "1:340980322183:web:034aa56a4cf1b671d44d22",
  measurementId: "G-MNBPNMVMS3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
