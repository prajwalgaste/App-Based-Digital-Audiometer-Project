import React, { useState, useEffect } from "react";
import { FIREBASE_AUTH } from "../FirebaseConfig.js";
import { onAuthStateChanged } from "firebase/auth";
import { Redirect } from "expo-router";
import SplashScreenComponent from "./Screens/MainScreen/SplashScreen.js";


export default function Index() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      FIREBASE_AUTH,
      (authenticatedUser) => {
        setUser(authenticatedUser);
        setLoading(false);
      }
    );

    return () => unsubscribe(); // Clean up on unmount
  }, []);

  console.log("user", user);

  // Show a splash screen while checking auth state
  if (loading) {
    return <SplashScreenComponent />;
  }

  // If user is authenticated, redirect to the home screen
  if (user) {
    return <Redirect href="/(tabs)/home" />;
  }

  // If user is NOT authenticated, redirect to Login screen
  return <Redirect href="/Screens/Login" />;
}
