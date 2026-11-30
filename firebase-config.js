import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCnr2gDpn4nIBFKSKJ5pfG24Q3MPsh9GpA",
    authDomain: "comany-alasel.firebaseapp.com",
    projectId: "comany-alasel",
    storageBucket: "comany-alasel.firebasestorage.app",
    messagingSenderId: "611710177852",
    appId: "1:611710177852:web:ab96cf05f5563a57d3e939",
    measurementId: "G-6QWDPXEHGP"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCnr2gDpn4nIBFKSKJ5pfG24Q3MPsh9GpA",
    authDomain: "comany-alasel.firebaseapp.com",
    projectId: "comany-alasel",
    storageBucket: "comany-alasel.firebasestorage.app",
    messagingSenderId: "611710177852",
    appId: "1:611710177852:web:ab96cf05f5563a57d3e939",
    measurementId: "G-6QWDPXEHGP"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);