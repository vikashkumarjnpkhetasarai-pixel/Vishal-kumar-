// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";
const firebaseConfig = {
  apiKey: "AIzaSyDhgZwQWMGNNLRfsRiytlIZFBGLnABBb4I",
  authDomain: "vishal-7cb11.firebaseapp.com",
  databaseURL: "https://vishal-7cb11-default-rtdb.firebaseio.com",
  projectId: "vishal-7cb11",
  storageBucket: "vishal-7cb11.firebasestorage.app",
  messagingSenderId: "877747853561",
  appId: "1:877747853561:web:afa812b85a9673bf962a28",
  measurementId: "G-5YYHZL61ZD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };