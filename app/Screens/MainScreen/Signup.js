import React, { useState } from "react";
import {
  View,
  Image,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  ScrollView,
} from "react-native";
import { Button, TextInput, Text, Card } from "react-native-paper";
import { Picker } from "@react-native-picker/picker";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { FIREBASE_AUTH, FIREBASE_DB } from "../../../FirebaseConfig";
import { doc, setDoc } from "firebase/firestore";
import { router } from "expo-router";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [gender, setGender] = useState("null");
    const [loading, setLoading] = useState(false);
  
  const auth = FIREBASE_AUTH;
  const db = FIREBASE_DB;
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };
  const handleSignup = async () => {
    try {
      setLoading(true);

      if (!name || !email || !password || gender === "null") {
        Alert.alert("Error", "All fields are required");
        return;
      }
      
      // if (isValidEmail(email)) {
      //   Alert.alert("Error", "Enter A Valid Email");
      //   return;
      // }

      if (password.length < 8) {
        Alert.alert("Error", "Password must be at least 8 characters");
        return;
      }

      if (password !== confirmPassword) {
        Alert.alert("Error", "Passwords do not match");
        return;
      }

      const response = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );
      const user = response.user;

      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name,
        email,
        gender,
        createdAt: new Date(),
      });

      Alert.alert("Success", "Account Created");
      router.push("/Screens/MainScreen/Login");
    } catch (error) {
      Alert.alert("Signup Error", error.message);
      console.log("Signup Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollView}>
      <Card style={styles.card}>
        <Image
          style={styles.image}
          source={require("../../assets/images/signup.png")}
          resizeMode="cover"
        />
        <TextInput
          label="Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
          mode="outlined"
        />
        <TextInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
          mode="outlined"
          keyboardType="email-address"
        />
        <TextInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
          mode="outlined"
        />
        <TextInput
          label="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          secureTextEntry
          style={styles.input}
          mode="outlined"
        />
        <Picker
          selectedValue={gender}
          style={styles.picker}
          onValueChange={(value) => setGender(value)}
        >
          <Picker.Item label="Select Gender" value="null" />
          <Picker.Item label="Male" value="Male" />
          <Picker.Item label="Female" value="Female" />
        </Picker>
        <Button
          mode="contained"
          onPress={handleSignup}
          style={styles.button}
          loading={loading}
        >
          Sign Up
        </Button>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F9FC",
    padding: 20,
  },
  scrollView: {
    flexGrow: 1,
    justifyContent: "center",
  },
  card: {
    padding: 20,
    borderRadius: 10,
    elevation: 5,
  },
  image: {
    width: 200,
    height: 100,
    alignSelf: "center",
    marginBottom: 20,
  },
  input: {
    marginBottom: 15,
  },
  picker: {
    backgroundColor: "#fff",
    marginBottom: 20,
    borderRadius: 10,
    borderColor: "#000",
    borderWidth: 1,
  },
  button: {
    marginTop: 10,
    backgroundColor: "#EB455F",
  },
});

export default Signup;
