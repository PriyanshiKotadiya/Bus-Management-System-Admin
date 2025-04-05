import { initializeApp } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js";
import { getFirestore, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyDw76fazKtrLHEl1sKNGcUIaSyhR6kHXww",
    authDomain: "testfirebase-8fd9c.firebaseapp.com",
    projectId: "testfirebase-8fd9c",
    storageBucket: "testfirebase-8fd9c.appspot.com",
    messagingSenderId: "880433984040",
    appId: "1:880433984040:web:d9b2b79fa636b069c37b1d",
    measurementId: "G-H7227YQBH0"
};

//  Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db }; // Add this at the bottom of firebase-config.js

console.log("Firebase Firestore Initialized");