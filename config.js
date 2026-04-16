// src/firebase/config.js
// Replace the values below with your actual Firebase project config
// Get these from: Firebase Console → Project Settings → Your Apps → Web App

import { initializeApp } from 'firebase/app'
import { getAuth }       from 'firebase/auth'
import { getFirestore }  from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyAM995trkiULnI-Kn-Xt9yhlJ5PgoQignQ",
  authDomain: "mycalmyspa.firebaseapp.com",
  projectId: "mycalmyspa",
  storageBucket: "mycalmyspa.firebasestorage.app",
  messagingSenderId: "441847701161",
  appId: "1:441847701161:web:3bd1f3c7383c634b5b13b8",
  measurementId: "G-3HC03E7FSQ"
};


const app = initializeApp(firebaseConfig)

export const auth = getAuth(app)
export const db   = getFirestore(app)
