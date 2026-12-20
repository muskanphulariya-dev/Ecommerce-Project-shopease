
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyD2Q1LzfI8GMNnkL5JvDda7tOVoDLYJJzQ",
    authDomain: "ecommproject-2a6c1.firebaseapp.com",
    projectId: "ecommproject-2a6c1",
    storageBucket: "ecommproject-2a6c1.firebasestorage.app",
    messagingSenderId: "651965845550",
    appId: "1:651965845550:web:ae5c5a62299c28bbaccfbf"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
