import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyD6-qYQ3uuNly2lknoGWH7McQrBhY2ilLk",
  authDomain: "fir-storage-aee96.firebaseapp.com",
  databaseURL: "https://fir-storage-aee96-default-rtdb.firebaseio.com/",
  projectId: "fir-storage-aee96",
  storageBucket: "fir-storage-aee96.firebasestorage.app",
  messagingSenderId: "672068247832",
  appId: "1:672068247832:web:071d549cb0907616dbfe6d",
  measurementId: "G-EEVGRXEX4B"
};

const app = initializeApp(firebaseConfig);

export const storage = getStorage(app);
export const database = getDatabase(app);