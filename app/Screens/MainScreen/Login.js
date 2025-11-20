import React, { useState, useEffect } from "react";
import { View, Image, StyleSheet, Alert } from "react-native";
import { Button, Text, Card, TextInput } from "react-native-paper";
import { signInWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { FIREBASE_AUTH } from "../../../FirebaseConfig";
import { router } from "expo-router";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const auth = FIREBASE_AUTH;

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        // If user is already logged in, prevent access to login screen
        router.replace("/(tabs)/home");
      }
    });

    return () => unsubscribe();
  }, []);

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleLogin = async () => {
    setLoading(true);
    try {
      if (!email || !password) {
        Alert.alert("Error", "All fields are required");
        return;
      }
      if (!isValidEmail(email)) {
        Alert.alert("Error", "Enter A Valid Email");
        return;
      }
      await signInWithEmailAndPassword(auth, email, password);
      Alert.alert("Success", "Login Successful");
      router.replace("/(tabs)/home"); // Prevent back navigation
    } catch (error) {
      Alert.alert("Error", error.message);
      console.log("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Image
          source={require("../../assets/images/login.png")}
          style={styles.image}
        />
        <Text style={styles.title}>Welcome Back!</Text>
        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          mode="outlined"
        />
        <TextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          mode="outlined"
        />
        <Button
          mode="contained"
          onPress={handleLogin}
          loading={loading}
          style={styles.button}
        >
          Login
        </Button>
        <Text style={styles.signUpText}>Don't have an account?</Text>
        <Button
          mode="text"
          onPress={() => {
            router.push("/Screens/MainScreen/Signup");
          }}
        >
          Sign Up
        </Button>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f9fa",
  },
  card: {
    padding: 20,
    width: "90%",
    borderRadius: 10,
  },
  image: {
    width: 150,
    height: 150,
    alignSelf: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
  input: {
    marginBottom: 15,
  },
  button: {
    marginTop: 10,
  },
  signUpText: {
    textAlign: "center",
    marginTop: 15,
  },
});

export default Login;
