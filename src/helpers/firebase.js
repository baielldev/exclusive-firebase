// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAVfRReUVpCRT1UnoU73uYAwCfet5CJTyU",
  authDomain: "exclusive-e344f.firebaseapp.com",
  projectId: "exclusive-e344f",
  storageBucket: "exclusive-e344f.firebasestorage.app",
  messagingSenderId: "97038940212",
  appId: "1:97038940212:web:9c42dcfed268364038b261",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
