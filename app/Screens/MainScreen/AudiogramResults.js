import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Card } from "react-native-paper";

const AudiogramResults = ({ results }) => {
  if (!results || results.length === 0) {
    return (
      <View style={styles.centeredContainer}>
        <Text style={styles.noDataText}>No audiogram results available</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {results.map((result, index) => (
        <Card key={index} style={styles.card}>
          <Card.Content>
            <Text style={styles.title}>Test Date: {result.date}</Text>
            <View style={styles.dataRow}>
              <Text style={styles.label}>Left Ear:</Text>
              <Text style={styles.value}>{result.leftEar} dB</Text>
            </View>
            <View style={styles.dataRow}>
              <Text style={styles.label}>Right Ear:</Text>
              <Text style={styles.value}>{result.rightEar} dB</Text>
            </View>
          </Card.Content>
        </Card>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  card: {
    marginBottom: 12,
    backgroundColor: "#f9f9f9",
    elevation: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  dataRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
  },
  value: {
    fontSize: 14,
  },
  centeredContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  noDataText: {
    fontSize: 16,
    color: "#666",
  },
});

export default AudiogramResults;
