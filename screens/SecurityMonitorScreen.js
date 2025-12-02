// screens/SecurityMonitorScreen.js
import React, { useState } from "react";
import { ScrollView, View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { styles, COLORS } from "../components/styles";

export default function SecurityMonitorScreen({ go }) {
  const [context, setContext] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  function handleAnalyze() {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setResult({
        anomalies: [{ 
          anomalyType: "Unauthorized entry", 
          confidenceLevel: 0.85, 
          description: "Gate opened at 02:00 without authorization", 
          timestamp: "2024-07-29T02:00:00Z" 
        }],
        summary: "1 anomaly detected: unauthorized entry at 02:00",
      });
    }, 1400);
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title="AI-Powered Security Analysis" onBack={() => go("guard-dashboard")} />
      <Card>
        <Text style={{ fontWeight: "700", fontSize: 18 }}>AI-Powered Security Analysis</Text>
        <Text style={{ color: "#64748b", marginTop: 6 }}>Upload a video feed for anomaly detection. (UI-only placeholder)</Text>
        <View style={{ height: 12 }} />
        <TouchableOpacity 
          style={[styles.btn, { backgroundColor: COLORS.muted }]} 
          onPress={() => Alert.alert("File picker not implemented in UI-only build")}
        >
          <Text>Select Video File</Text>
        </TouchableOpacity>
        <TextInput placeholder="Additional context (optional)" value={context} onChangeText={setContext} style={styles.input} />
        <SmallButton onPress={handleAnalyze} style={{ marginTop: 12 }}>
          {isAnalyzing ? "Analyzing..." : "Analyze Feed"}
        </SmallButton>
      </Card>
      {result && (
        <Card style={{ marginTop: 12 }}>
          <Text style={{ fontWeight: "700" }}>Analysis Results</Text>
          <Text style={{ marginTop: 8 }}>{result.summary}</Text>
          {result.anomalies.length > 0 && (
            <View style={{ marginTop: 8 }}>
              <Text style={{ fontWeight: "700" }}>{result.anomalies.length} Anomalies Detected</Text>
              {result.anomalies.map((a, i) => (
                <Card key={i} style={{ marginTop: 8, backgroundColor: "#FEF3F2" }}>
                  <Text style={{ fontWeight: "700" }}>{a.anomalyType}</Text>
                  <Text>Confidence: {(a.confidenceLevel * 100).toFixed(0)}%</Text>
                  <Text style={{ marginTop: 4 }}>{a.description}</Text>
                  <Text style={{ marginTop: 4, color: "#475569" }}>Timestamp: {a.timestamp}</Text>
                </Card>
              ))}
            </View>
          )}
        </Card>
      )}
    </ScrollView>
  );
}