import React, { useState, useRef } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import {
  VictoryChart,
  VictoryLine,
  VictoryScatter,
  VictoryAxis,
  VictoryLegend,
  VictoryTheme,
} from "victory-native";

const { width: screenWidth } = Dimensions.get("window");

const ModernAudiogram = ({ leftEarData, rightEarData }) => {
  console.log("leftEarData", leftEarData,"rightEarData", rightEarData);
  
  const [chartDimensions] = useState({
    width: screenWidth - 40,
    height: 300,
  });

  return (
    <View style={styles.container}>
      <View style={styles.chartContainer}>
        <Text style={styles.title}>Your Audiogram</Text>
        <Text style={styles.subtitle}>
          "An Audiogram shows how loud sounds need to be at different
          frequencies for you to hear them."
        </Text>
        <VictoryChart
          theme={VictoryTheme.material}
          width={chartDimensions.width}
          height={chartDimensions.height}
        >
          {/* Legend */}
          <VictoryLegend
            x={chartDimensions.width / 5}
            y={10}
            orientation="horizontal"
            gutter={20}
            style={{ labels: { fontSize: 14, fontWeight: "bold" } }}
            data={[
              { name: "Left Ear", symbol: { fill: "#007BFF" } },
              { name: "Right Ear", symbol: { fill: "#FF5733" } },
            ]}
          />

          {/* Data Lines */}
          <VictoryLine
            data={leftEarData}
            style={{ data: { strokeWidth: 3, stroke: "#007BFF" } }}
          />
          <VictoryLine
            data={rightEarData}
            style={{ data: { strokeWidth: 3, stroke: "#FF5733" } }}
          />

          {/* Data Points */}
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
          {/* X-Axis */}
          <VictoryAxis
            tickValues={[
              "0",
              "125",
              "250",
              "500",
              "1000",
              "2000",
              "4000",
              "8000",
            ]}
            label="Frequency (Hz)"
            style={{
              axis: { stroke: "#bbb" },
              tickLabels: { fontSize: 12, fill: "#333", padding: 20 },
              axisLabel: { fontSize: 14, fontWeight: "bold", padding: 45 },
              grid: { stroke: "#ddd" },
            }}
          />
          {/* Y-Axis */}
          <VictoryAxis
            tickValues={[-10, 0, 20, 40, 60, 80, 100, 120]}
            dependentAxis
            label="Hearing Level (dB)"
            style={{
              axis: { stroke: "#bbb" },
              tickLabels: { fontSize: 12, fill: "#333" },
              axisLabel: { fontSize: 14, fontWeight: "bold", padding: 40 },
              grid: { stroke: "#ddd" },
            }}
          />
        </VictoryChart>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 15,
    paddingHorizontal: 20,
  },
  chartContainer: {
    backgroundColor: "#fff",
    borderRadius: 15,
    paddingVertical: 10,
    paddingHorizontal: 10,
    // shadowColor: "#000",
    // shadowOpacity: 0.1,
    // shadowOffset: { width: 0, height: 3 },
    // shadowRadius: 5,
    // elevation: 5,
  },
});

export default ModernAudiogram;
