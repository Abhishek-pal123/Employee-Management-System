// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC1Qf-I-X1wo1xVcU0r24Z11hq9jlPtKwY",
  authDomain: "employee-management-syst-3808c.firebaseapp.com",
  projectId: "employee-management-syst-3808c",
  storageBucket: "employee-management-syst-3808c.firebasestorage.app",
  messagingSenderId: "101967701960",
  appId: "1:101967701960:web:3f06e34e888f4e75ad82fd"
};

// Initialize Firebase
 export const app = initializeApp(firebaseConfig);

 export const db =getFirestore(app)