// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getAuth } from "firebase/auth";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAGZHXPsXqmZBgdnqOuV9Rk8jlarQFtou0",
  authDomain: "smart-deals-fs.firebaseapp.com",
  projectId: "smart-deals-fs",
  storageBucket: "smart-deals-fs.firebasestorage.app",
  messagingSenderId: "327801496347",
  appId: "1:327801496347:web:3a602da3869233fec4e9be",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
