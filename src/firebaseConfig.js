// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
import { getStorage } from "firebase/storage";
import {getFirestore } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBpSLtU1q1GQmTcwsig60JKbjK-4s573Qk",
  authDomain: "socialmedia-2298d.firebaseapp.com",
  databaseURL: "https://socialmedia-2298d-default-rtdb.firebaseio.com",
  projectId: "socialmedia-2298d",
  storageBucket: "socialmedia-2298d.firebasestorage.app",
  messagingSenderId: "260543971407",
  appId: "1:260543971407:web:fbe6402eca4123f4436a3a",
  measurementId: "G-WCQ7ZV6LTN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const database = getDatabase(app);
export const db = getDatabase(app);
const storage = getStorage(app);
export { storage };

// export const auth=getAuth();
// export default app;