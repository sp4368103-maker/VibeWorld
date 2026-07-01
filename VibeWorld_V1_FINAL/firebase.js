// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCxjMyLQOXHcpOE49HFYgJ2Rrw3p9Lbnos",
  authDomain: "vibeworld-d1dfc.firebaseapp.com",
  projectId: "vibeworld-d1dfc",
  storageBucket: "vibeworld-d1dfc.firebasestorage.app",
  messagingSenderId: "423753147003",
  appId: "1:423753147003:web:ef33bb1c2dc8ffcaca78de",
  measurementId: "G-F0JG2T8JTJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { auth, db, storage };
