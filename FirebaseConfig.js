import { initializeApp } from "firebase/app";
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  where,
  getDocs,
} from "firebase/firestore";



const firebaseConfig = {
  apiKey: "AIzaSyCaKGGi2ud59WSepHQ607ifb9OJQ7QAX5k",
  authDomain: "app-based-digital-audiometer.firebaseapp.com",
  projectId: "app-based-digital-audiometer",
  storageBucket: "app-based-digital-audiometer.firebasestorage.app",
  messagingSenderId: "944427763327",
  appId: "1:944427763327:web:ab864908dba9996b1ce14a",
  measurementId: "G-KHLRC8FY4J"
};


// Initialize Firebase App
const FIREBASE_APP = initializeApp(firebaseConfig);

// Initialize Authentication with AsyncStorage Persistence
const FIREBASE_AUTH = initializeAuth(FIREBASE_APP, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

// Initialize Firestore Database
const FIREBASE_DB = getFirestore(FIREBASE_APP);

export {
  FIREBASE_APP,
  FIREBASE_AUTH,
  FIREBASE_DB,
  collection,
  addDoc,
  query,
  where,
  getDocs,
};
