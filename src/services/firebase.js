import { initializeApp } from 'firebase/app';
import { getAuth, setPersistence, browserLocalPersistence } from 'firebase/auth';

// please replace with own crediantials
const firebaseConfig = {
  apiKey: "AIzaSyAss_Ovy8WnyjBuNCCd_jjuCdJpYWHgKVI",
  authDomain: "task-manager-7a470.firebaseapp.com",
  projectId: "task-manager-7a470",
  storageBucket: "task-manager-7a470.firebasestorage.app",
  messagingSenderId: "196903778292",
  appId: "1:196903778292:web:1d05d4392e4caecd146ba1",
  measurementId: "G-JM06SCVKJN"
};

if (!firebaseConfig.apiKey || firebaseConfig.apiKey === "") {
  alert(
    "Firebase Configuration Missing!\n\n" +
    "Please add your Firebase credentials to proceed:\n\n" +
    "1. Go to src/services/firebase.js\n" +
    "2. Replace the empty firebaseConfig values with your Firebase project credentials\n" +
    "3. You can get these from: Firebase Console > Project Settings > General\n\n" +
    "The app won't work without proper Firebase configuration."
  );
  throw new Error("Firebase configuration is incomplete. Please add your credentials to src/services/firebase.js");
}

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

setPersistence(auth, browserLocalPersistence)
  .catch((error) => {
    console.error("Error enabling persistence:", error);
  });

export default app;
