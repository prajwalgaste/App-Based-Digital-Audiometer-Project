import React, { useState, useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Dimensions,
  TouchableOpacity,
  Modal,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useLocalSearchParams } from "expo-router";
import {
  VictoryChart,
  VictoryLine,
  VictoryAxis,
  VictoryTooltip,
  VictoryScatter,
  VictoryTheme,
  VictoryLabel,
  VictoryLegend,
} from "victory-native";
import { Ionicons } from "@expo/vector-icons";
import ModernAudiogram from "../../Components/ModernAudiogram";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

const calculateAverage = (data) => {
  const sum = data.reduce((acc, point) => acc + point.y, 0);
  const avg = sum / data.length;
  return Math.round(avg);
};

// ref: https://doi.org/10.2471%2FBLT.19.230367
const determineHearingCategory = (average) => {
  const hearingCategories = {
    Normal: [-10, 19],
    Mild: [20, 34],
    Moderate: [35, 49],
    "Moderately Severe": [50, 64],
    Severe: [65, 79],
    Profound: [80, Infinity],
  };

  for (const category in hearingCategories) {
    const [min, max] = hearingCategories[category];
    if (average >= min && average <= max) {
      const formattedRange = `${min} to ${max}`;
      return {
        category,
        formattedResult: `${category} Hearing`,
        formattedRange,
      };
    }
  }

  return {
    category: "Uncategorized",
    formattedResult: "Uncategorized Hearing",
    formattedRange: "abnormal range",
  };
};

const Results = ({ leftEarData, rightEarData }) => {
  const params = useLocalSearchParams();
  let resultProp = params.results;
  console.log("resultPropd", resultProp);

  if (typeof resultProp === "string") {
    try {
      resultProp = JSON.parse(resultProp);
    } catch (error) {
      console.error("Error parsing results JSON:", error);
      resultProp = null;
    }
  }

  console.log("results type", typeof resultProp);

  if (typeof resultProp === "object" && Array.isArray(resultProp)) {
    leftEarData = resultProp
      .filter(
        (item) =>
          item.ear === "left" && item.measurementType === "AIR_UNMASKED_LEFT"
      )
      .map((item) => ({ x: item.frequency.toString(), y: item.threshold }));

    rightEarData = resultProp
      .filter(
        (item) =>
          item.ear === "right" && item.measurementType === "AIR_UNMASKED_RIGHT"
      )
      .map((item) => ({ x: item.frequency.toString(), y: item.threshold }));
  } else {
    console.log("Invalid results format");
  }

  if (!leftEarData || !rightEarData) {
    leftEarData = [
      { x: "125", y: 40 },
      { x: "250", y: 45 },
      { x: "500", y: 40 },
      { x: "1000", y: 35 },
      { x: "2000", y: 45 },
      { x: "4000", y: 50 },
      { x: "8000", y: 55 },
    ];

    rightEarData = [
      { x: "125", y: 50 },
      { x: "250", y: 60 },
      { x: "500", y: 70 },
      { x: "1000", y: 65 },
      { x: "2000", y: 55 },
      { x: "4000", y: 40 },
      { x: "8000", y: 30 },
    ];
  }

  const leftEarAverage = calculateAverage(leftEarData);
  const rightEarAverage = calculateAverage(rightEarData);

  const categoryInfo = {
    Normal: "You can hear a whisper, rustling leaves, and ticking clocks.",
    Mild: "You can hear a conversation in a quiet room, but may have difficulty hearing a whisper or soft sounds.",
    Moderate: " You may difficulty hearing some quieter conversations.",
    "Moderately Severe":
      " You may have difficulty hearing a normal conversation. May lip-read or use hearing aids to assist with communication.",
    Severe:
      "You can understand speech only if the speaker is in close proximity.",
    Profound:
      ' You face proble in understanding speech. Unable to hear "loud" stimuli such as lawn mowers or passing cars.',
  };

  const leftEarCategoryInfo = determineHearingCategory(leftEarAverage);
  const rightEarCategoryInfo = determineHearingCategory(rightEarAverage);
  const combinedCategoryInfo = determineHearingCategory(
    (leftEarAverage + rightEarAverage) / 2
  );

  const { t } = useTranslation();
  const yTickCount = 12;

  const [chartDimensions, setChartDimensions] = useState({
    width: screenWidth,
    height: 300,
  });

  const [modalVisible, setModalVisible] = useState(false);

  const handleExportPDF = async (e) => {
    console.log("Export to PDF");
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollViewContainer}>
      <View style={styles.container}>
        {/* Share Button */}
        <TouchableOpacity
          style={styles.shareButton}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="share" size={30} color="white" />
        </TouchableOpacity>

        {/* Export Modal */}
        <Modal
          animationType="slide"
          transparent
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.modalContainer}>
            <TouchableOpacity
              style={styles.option}
              onPress={() => console.log("Export to PDF")}
            >
              <Text style={styles.optionText}>Export to PDF</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalVisible(false)}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </Modal>
        {/* Hearing Results */}
        <Text style={styles.title}>{t("Your Results")}</Text>
        <View style={styles.gridItem}>
          <Text style={styles.headerText}>
            {t(combinedCategoryInfo.formattedResult)}
          </Text>
          <Text style={styles.pText}>
            {t(
              `You can hear sounds from ${combinedCategoryInfo.formattedRange}`
            )}
          </Text>
        </View>
        {/* Ear Results */}
        <View style={styles.twoColumnContainer}>
          <View style={styles.earGridItem}>
            <Text style={styles.headerText}>{t("Left Ear")}</Text>
            <Image
              style={styles.image}
              source={require("../../assets/leftear.png")}
              resizeMode="cover"
            />
            <Text style={styles.resultText2}>{t(`${leftEarAverage} dB`)}</Text>
            <Text style={styles.resultText}>
              {t(leftEarCategoryInfo.formattedResult)}
            </Text>
          </View>

          <View style={styles.earGridItem}>
            <Text style={styles.headerText}>{t("Right Ear")}</Text>
            <Image
              style={styles.image}
              source={require("../../assets/rightear.png")}
              resizeMode="cover"
            />
            <Text style={styles.resultText2}>{t(`${rightEarAverage} dB`)}</Text>
            <Text style={styles.resultText}>
              {t(rightEarCategoryInfo.formattedResult)}
            </Text>
          </View>
        </View>

        {/* Modern Audiogram */}
        <ModernAudiogram
          leftEarData={leftEarData}
          rightEarData={rightEarData}
        />
        <View style={styles.subContainer}>
          <View style={styles.backgroundContainer}>
            <Image
              style={styles.backgroundImage}
              source={require("../../assets/audiogram-bg.png")}
              resizeMode="cover"
            />
          </View>
          <View style={styles.chartContainer}>
            <VictoryChart
              theme={VictoryTheme.grayscale}
              width={chartDimensions.width}
              height={chartDimensions.height}
              padding={{ top: -6, left: 50, right: 60, bottom: 65 }} // Adjust padding for proper alignment
              style={{ background: { opacity: 0 } }}
            >
              <VictoryLine
                data={leftEarData}
                style={{
                  data: { strokeWidth: 4, stroke: "#2b3467" },
                }}
              />
              <VictoryLine
                data={rightEarData}
                style={{
                  data: { strokeWidth: 4, stroke: "red" },
                }}
              />

              <VictoryScatter
                data={leftEarData}
                size={6}
                style={{
                  data: { fill: "#2b3467", shape: "cross" },
                }}
                labels={({ datum }) => datum.x}
                labelComponent={
                  <VictoryTooltip
                    dy={-15}
                    constrainToVisibleArea
                    renderInPortal={false}
                  />
                }
              />
              <VictoryScatter
                data={rightEarData}
                size={6}
                style={{
                  data: { fill: "red", shape: "circle" },
                }}
                labels={({ datum }) => datum.x}
                labelComponent={
                  <VictoryTooltip
                    dy={-15}
                    constrainToVisibleArea
                    renderInPortal={false}
                  />
                }
              />
              <VictoryAxis
                categories={{
                  x: ["0", "125", "250", "500", "1000", "2000", "4000", "8000"],
                }}
                tickLabels={["0", "125", "250", "500", "1k", "2k", "4k", "8k"]}
                tickValues={[0, 125, 250, 500, 1000, 2000, 4000, 8000]}
                style={{
                  ticks: { opacity: 0 },
                  tickLabels: { opacity: 0 },
                  axis: { opacity: 0 },
                }}
              />
              <VictoryAxis
                dependentAxis
                invertAxis
                tickCount={yTickCount}
                style={{
                  ticks: { opacity: 0 },
                  tickLabels: { opacity: 0 },
                  axis: { opacity: 0 },
                }}
                domain={[-10, 120]}
              />
            </VictoryChart>
          </View>
          <View style={styles.backgroundContainer2}>
            <Image
              style={styles.backgroundImage2}
              source={require("../../assets/legend.jpeg")}
              resizeMode="cover"
            />
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollViewContainer: {
    flexGrow: 1,
    backgroundColor: "white",
  },
  container: {
    flex: 1,
    alignItems: "stretch",
    padding: 10,
    paddingTop: 50,
    backgroundColor: "#f5f5f5",
  },
  subContainer: {
    flex: 1,
    alignItems: "stretch",
    padding: 10,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: "#eb4557",
  },
  gridItem: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    margin: 7,
    padding: 10,
    backgroundColor: "white",
    borderRadius: 10,
  },
  twoColumnContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  twoColumnContainer2: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  column2: {
    flex: 1,
    marginHorizontal: 15,
  },
  columnHeaderText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#eb455f",
    marginBottom: 5,
  },

  columnText: {
    fontSize: 14,
    color: "#2b3467",
  },
  earGridItem: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    margin: 7,
    padding: 10,
    backgroundColor: "white",
    borderRadius: 10,
    width: "48%", // Adjust the width as needed
  },
  headerText: {
    fontSize: 20,
    marginBottom: 10,
    textAlign: "center",
    color: "#eb4557",
  },
  pText: {
    fontSize: 15,
    textAlign: "auto",
    color: "#2b3467",
  },
  image: {
    width: 100,
    height: 100,
  },
  resultText: {
    fontSize: 15,
    height: 20,
    textAlign: "center",
    color: "#eb455f",
  },
  resultText2: {
    fontSize: 20,
    textAlign: "center",
    color: "#2b3467",
  },
  backgroundContainer: {
    width: screenWidth,
    height: 250,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backgroundImage: {
    flex: 1,
    width: screenWidth,
    height: undefined,
    resizeMode: "center",
  },
  backgroundContainer2: {
    width: screenWidth,
    position: "absolute",
    top: 250,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backgroundImage2: {
    alignItems: "stretch",
    justifyContent: "center",
    flex: 1,
    width: screenWidth,
    height: undefined,
    resizeMode: "contain",
  },
  chartContainer: {
    width: screenWidth,
    position: "relative",
    zIndex: 1,
    backgroundColor: "transparent",
    borderRadius: 10,
    overflow: "hidden",
  },
  shareButton: {
    position: "absolute",
    top: 10,
    right: 10,
    zIndex: 2,
    borderRadius: 50,
    padding: 10,
    paddingTop: 50,
  },
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#bad7e9",
  },
  option: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "black",
    width: "100%",
    alignItems: "center",
  },
  optionText: {
    fontSize: 18,
    color: "black",
  },
  cancelText: {
    marginTop: 20,
    fontSize: 18,
    color: "#2b3467",
  },
});

export default Results;
