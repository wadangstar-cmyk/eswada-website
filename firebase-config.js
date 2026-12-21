import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

// Konfigurasi aplikasi Firebase ESWADA.
// Konfigurasi web Firebase memang digunakan di sisi browser.
// Keamanan data tetap ditentukan oleh Authentication dan Firestore Rules.
const firebaseConfig = {
    apiKey: "AIzaSyC9U1mUWaG0SRr7obS1ZmYR51F7nKrcyus",
    authDomain: "aplikasisekolah-wadangii.firebaseapp.com",
    projectId: "aplikasisekolah-wadangii",
    storageBucket: "aplikasisekolah-wadangii.firebasestorage.app",
    messagingSenderId: "975899190772",
    appId: "1:975899190772:web:c6a07e02b896fb8bb2c5a1"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
