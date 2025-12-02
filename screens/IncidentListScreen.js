// screens/IncidentListScreen.js
import React from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { useDataContext } from "../AppContext";

export default function IncidentListScreen({ go }) {
  const { getIncidents, updateIncidentStatus, deleteIncident } = useDataContext();
  const incs = getIncidents();

  function handleUpdate(incId) {
    Alert.alert("Update Status", "Mark incident as Resolved?", [
      { text: "Cancel", style: "cancel" },
      { text: "Mark Resolved", onPress: () => updateIncidentStatus(incId, "Resolved") },
    ]);
  }

  function handleDelete(incId) {
    Alert.alert("Delete Incident", "Are you sure?", [
      { text: "No", style: "cancel" },
      { text: "Yes", onPress: () => deleteIncident(incId) },
    ]);
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title="Incidents" onBack={() => go("guard-dashboard")} />
      <View style={{ height: 12 }} />
      {incs.map((inc) => (
        <Card key={inc.id} style={{ marginBottom: 12 }}>
          <Text style={{ fontWeight: "700" }}>{inc.id}</Text>
          <Text style={{ color: "#334155", marginTop: 4 }}>{inc.desc}</Text>
          <Text style={{ color: "#475569", marginTop: 6 }}>{inc.date} at {inc.time}</Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 8 }}>
            <Text>{inc.homeowner}</Text>
            <Text style={{ color: "#334155", fontWeight: "700" }}>{inc.status}</Text>
          </View>
          <View style={{ height: 8 }} />
          <View style={{ flexDirection: "row", gap: 8 }}>
            <SmallButton onPress={() => handleUpdate(inc.id)} style={{ backgroundColor: "#10b981" }}>Resolve</SmallButton>
            <SmallButton onPress={() => handleDelete(inc.id)} style={{ backgroundColor: "#ef4444" }}>Delete</SmallButton>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}