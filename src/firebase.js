// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDa_SCsddFYCchsyfKXN9qBHK3UtnD_amY",
  authDomain: "ecomerce-97352.firebaseapp.com",
  projectId: "ecomerce-97352",
  storageBucket: "ecomerce-97352.appspot.com",
  messagingSenderId: "543699455343",
  appId: "1:543699455343:web:4d4dcdb677458a5563ec9a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
