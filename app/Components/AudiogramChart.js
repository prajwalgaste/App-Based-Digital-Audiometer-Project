import React from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import {
  VictoryChart,
  VictoryLine,
  VictoryScatter,
  VictoryAxis,
  VictoryLegend,
  VictoryTheme,
  VictoryBar,
} from "victory-native";

const { width: screenWidth } = Dimensions.get("window");

const backgroundData = [
  { threshold: 10, color: "#00AEEF" }, // Normal
  { threshold: 30, color: "#FFCCFF" }, // Mild
  { threshold: 50, color: "#FFFF99" }, // Moderate
  { threshold: 70, color: "#99FF99" }, // Severe
  { threshold: 120, color: "#F4C7AB" }, // Profound
];

const AudiogramChart = ({ leftEarData, rightEarData }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Audiogram</Text>
      <View style={styles.chartContainer}>
        <VictoryChart
          theme={VictoryTheme.material}
          width={screenWidth - 40}
          height={300}
          domainPadding={20}
        >
          {/* Background Colors */}
          {backgroundData.map((bg, index) => (
            <VictoryBar
              key={index}
              data={[{ x: "", y: bg.threshold }]}
              style={{ data: { fill: bg.color, opacity: 0.5 } }}
              barWidth={screenWidth - 50}
              alignment="start"
            />
          ))}

          <VictoryLegend
            x={50}
            y={10}
            orientation="horizontal"
            gutter={20}
            style={{ labels: { fontSize: 14, fontWeight: "bold" } }}
            data={[
              { name: "Left Ear", symbol: { fill: "#007BFF" } },
              { name: "Right Ear", symbol: { fill: "#FF5733" } },
            ]}
          />
          <VictoryLine
            data={leftEarData}
            style={{ data: { strokeWidth: 3, stroke: "#007BFF" } }}
          />
          <VictoryLine
            data={rightEarData}
            style={{ data: { strokeWidth: 3, stroke: "#FF5733" } }}
          />
          <VictoryScatter
            data={leftEarData}
            size={5}
            style={{ data: { fill: "#007BFF" } }}
          />
          <VictoryScatter
            data={rightEarData}
            size={5}
            style={{ data: { fill: "#FF5733" } }}
          />
          <VictoryAxis
            tickValues={[0,125, 250, 500, 1000, 2000, 4000, 8000]}
            label="Frequency (Hz)"
            style={axisStyles}
          />
          <VictoryAxis
            tickValues={[0, 20, 40, 60, 80, 100, 120]}
            dependentAxis
            label="Threshold (dB)"
            style={axisStyles}
          />
        </VictoryChart>
      </View>
    </View>
  );
};

const axisStyles = {
  axis: { stroke: "#ccc" },
  tickLabels: { fontSize: 12, fill: "#555", padding: 5 },
  axisLabel: { fontSize: 14, padding: 30, fontWeight: "bold" },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    alignItems: "center",
    padding: 20,
  },
  title: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 10,
  },
  chartContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    elevation: 5,
    paddingLeft: 50,
  },
});

export default AudiogramChart;
