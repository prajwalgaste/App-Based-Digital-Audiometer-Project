import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Dimensions,
  ScrollView,
} from "react-native";
import { Card, Avatar, Button } from "react-native-paper";
import ProgressCircle from "react-native-progress/Circle";
import {
  collection,
  FIREBASE_AUTH,
  FIREBASE_DB,
  getDocs,
} from "../../FirebaseConfig";
import { signOut } from "firebase/auth";
import { router } from "expo-router";
import ModernAudiogram from "../Components/ModernAudiogram";

const { width, height } = Dimensions.get("window");

const home = () => {
  const [leftEarHealth, setLeftEarHealth] = useState(0);
  const [rightEarHealth, setRightEarHealth] = useState(0);
  const [leftEarHealthData, setLeftEarHealthData] = useState([]);
  const [rightEarHealthData, setRightEarHealthData] = useState([]);
  const [rightEardB, setRightEardB] = useState(0);
  const [leftEardB, setLeftEardB] = useState(0);

  // const leftEarHealth = 0.75; // 75%
  // const rightEarHealth = 0.85; // 85%
  const handleLogout = async () => {
    try {
      await signOut(FIREBASE_AUTH);
      router.replace("/Screens/MainScreen/Login"); // Redirect to login on logout
    } catch (error) {
      console.log("Logout Error:", error.message);
    }
  };
  const fetchUserSubcollectionData = async () => {
    try {
      const user = FIREBASE_AUTH.currentUser;
      if (!user) {
        console.error("No authenticated user found");
        return;
      }
      const userId = user.uid;

      // Reference the subcollection
      const subCollectionRef = collection(
        FIREBASE_DB,
        "users",
        userId,
        "resultsHistory"
      );

      // Fetch all documents from subcollection
      const querySnapshot = await getDocs(subCollectionRef);
      let subcollectionData = [];

      querySnapshot.forEach((doc) => {
        subcollectionData.push({ id: doc.id, ...doc.data() });
      });

      // console.log(
      //   "Fetched Subcollection Data:",
      //   JSON.stringify(subcollectionData[0])
      // );
      const data = sortByLatestTimestamp(subcollectionData);
      // console.log(
      //   "data",
      //   JSON.stringify(data[0].results.Results.pta_left)
      // );
      // setLeftEardB(data[0].results.Results.pta_left);
      // setRightEardB(data[0].results.Results.pta_right);
      // setLeftEarHealth(calculateEarHealth(data[0].results.Results.pta_left));
      // setRightEarHealth(calculateEarHealth(data[0].results.Results.pta_right));
      getGraphData(data[0].results.Results.info);
          setLeftEarHealth(
            calculateEarHealth(
              leftEarHealthData.length>0 ?calculateAverage(leftEarHealthData):0
            )
          );
          setRightEarHealth(
            calculateEarHealth(rightEarHealthData.length>0 ?calculateAverage(rightEarHealthData):0)
          );
          console.log("leftEarHealthData", leftEarHealthData);
          console.log("rightEarHealthData", rightEarHealthData);
      return subcollectionData;
    } catch (error) {
      console.error("Error fetching subcollection data:", error);
    }
  };
  const hearingCategories = {
    Normal: [-10, 19],
    Mild: [20, 34],
    Moderate: [35, 49],
    "Moderately Severe": [50, 64],
    Severe: [65, 79],
    Profound: [80, Infinity],
  };

  const calculateAverage = (data) => {
    console.log("data",data);
    const sum = data.reduce((acc, point) => acc + point.y, 0);
    console.log("sum", sum);

    const avg = sum / data.length;
    console.log("avg", avg);

    return Math.round(avg);
  };
  // Function to calculate ear health (0 to 1)
  const calculateEarHealth = (ptaValue) => {
    const minHL = -10; // Best hearing threshold
    const maxHL = 80; // Worst hearing threshold (Profound)

    // Normalize to a 0-1 scale (1 means best health, 0 means worst)
    let health = 1 - (ptaValue - minHL) / (maxHL - minHL);

    // Clamp value between 0 and 1
    return Math.max(0, Math.min(health, 1));
  };

  function sortByLatestTimestamp(data) {
    return data.sort((a, b) => {
      const aTimestamp =
        a.timestamp.seconds * 1000 + a.timestamp.nanoseconds / 1000000;
      const bTimestamp =
        b.timestamp.seconds * 1000 + b.timestamp.nanoseconds / 1000000;
      return bTimestamp - aTimestamp; // Sort in descending order
    });
  }
  const getHearingCategory = (ptaValue) => {
    for (const category in hearingCategories) {
      const [min, max] = hearingCategories[category];
      if (ptaValue >= min && ptaValue <= max) {
        return category;
      }
    }
    return "Unknown";
  };
const getGraphData = (data) => {
    if (typeof data === "string") {
      try {
        data = JSON.parse(data);
      } catch (error) {
        console.error("Error parsing results JSON:", error);
        data = null;
      }
    }
    if (typeof data === "object" && Array.isArray(data)) {
      setRightEarHealthData(data
        .filter(
          (item) =>
            item.ear === "left" && item.measurementType === "AIR_UNMASKED_LEFT"
        )
        .map((item) => ({ x: item.frequency.toString(), y: item.threshold })));

      setLeftEarHealthData(data
        .filter(
          (item) =>
            item.ear === "right" &&
            item.measurementType === "AIR_UNMASKED_RIGHT"
        )
        .map((item) => ({ x: item.frequency.toString(), y: item.threshold })));
    
    } else {
      console.log("Invalid results format");
    }

    if (!leftEarHealthData || !rightEarHealthData) {
      setLeftEarHealthData([
        { x: "125", y: 40 },
        { x: "250", y: 45 },
        { x: "500", y: 40 },
        { x: "1000", y: 35 },
        { x: "2000", y: 45 },
        { x: "4000", y: 50 },
        { x: "8000", y: 55 },
      ]);

      setRightEarHealthData( [
        { x: "125", y: 50 },
        { x: "250", y: 60 },
        { x: "500", y: 70 },
        { x: "1000", y: 65 },
        { x: "2000", y: 55 },
        { x: "4000", y: 40 },
        { x: "8000", y: 30 },
      ]);
    }
}
  useEffect(() => {
    fetchUserSubcollectionData();
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Image
          source={require("../assets/images/ears.jpeg")}
          style={styles.logo}
        />
        <Text style={styles.appName}>EarCare App</Text>
        <Avatar.Image
          size={45}
          source={{ uri: "https://xsgames.co/randomusers/avatar.php?g=male" }}
        />
      </View>
      <ScrollView>
        {/* Ear Pod Health Cards */}
        <View style={styles.cardContainer}>
          {/* Left Ear Pod */}
          <Card style={styles.card}>
            <Text style={styles.cardTitle}>Left Ear</Text>
            <View style={styles.progressContainer}>
              <ProgressCircle
                size={120}
                progress={leftEarHealth}
                color="#4CAF50"
                unfilledColor="#E0E0E0"
                borderWidth={5}
                thickness={6}
              />
              <Image
                source={require("../assets/images/leftAirpods.png")}
                style={styles.earImage}
              />
            </View>
            <Text style={styles.percentage}>
              {(leftEarHealth * 100).toFixed(0)}%
            </Text>
            <Text style={styles.percentage}>
              {getHearingCategory(leftEardB) + ":" + leftEardB}
            </Text>
          </Card>

          {/* Right Ear Pod */}
          <Card style={styles.card}>
            <Text style={styles.cardTitle}>Right Ear</Text>
            <View style={styles.progressContainer}>
              <ProgressCircle
                size={120}
                progress={rightEarHealth}
                color="#FF5722"
                unfilledColor="#E0E0E0"
                borderWidth={5}
                thickness={6}
              />
              <Image
                source={require("../assets/images/rightAirpods.png")}
                style={styles.earImage}
              />
            </View>
            <Text style={styles.percentage}>
              {(rightEarHealth * 100).toFixed(0)}%
            </Text>
            <Text style={styles.percentage}>
              {getHearingCategory(rightEardB) + ":" + rightEardB}
            </Text>
          </Card>
        </View>

        {/* Additional Data Section */}
        <View style={styles.bottomSection}>
          <Text style={styles.bottomText}>Additional Data & Insights</Text>
        </View>
        <Button
          mode="contained"
          style={{ marginTop: 10 }}
          onPress={() => {
            router.push("/Screens/MainScreen/BeforeTest1");
          }}
        >
          <Text>Start Test</Text>
        </Button>
        {/* <Button
          mode="contained"
          style={{ marginTop: 10 }}
          onPress={handleLogout}
        >
          <Text>Log Out</Text>
        </Button>
        <Button
          mode="contained"
          style={{ marginTop: 10 }}
          onPress={fetchUserSubcollectionData}
        >
          <Text>get</Text>
        </Button> */}
        <ModernAudiogram
          leftEarData={leftEarHealthData}
          rightEarData={rightEarHealthData}
        />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    padding: 20,
    paddingTop: height * 0.05,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  logo: {
    width: 50,
    height: 50,
  },
  appName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  cardContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  card: {
    flex: 1,
    marginHorizontal: 10,
    padding: 20,
    alignItems: "center",
    borderRadius: 12,
    elevation: 3,
    backgroundColor: "#fff",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#555",
  },
  progressContainer: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
  },
  earImage: {
    position: "absolute",
    width: 50,
    height: 50,
    resizeMode: "contain",
  },
  percentage: {
    marginTop: 10,
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  bottomSection: {
    marginTop: 30,
    padding: 20,
    backgroundColor: "#E3E3E3",
    alignItems: "center",
    borderRadius: 10,
    width: width * 0.9,
    alignSelf: "center",
  },
  bottomText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#555",
  },
});

export default home;
