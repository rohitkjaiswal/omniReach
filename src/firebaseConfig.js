// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCniAIbONdARj6xbBxnTBgru7iTE9GQbUc",
    authDomain: "omnireach-nerora.firebaseapp.com",
    databaseURL: "https://omnireach-nerora-default-rtdb.firebaseio.com",
    projectId: "omnireach-nerora",
    storageBucket: "omnireach-nerora.firebasestorage.app",
    messagingSenderId: "570819318923",
    appId: "1:570819318923:web:a99801c2e82793e386b08e",
    measurementId: "G-50GHDMB93P"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };