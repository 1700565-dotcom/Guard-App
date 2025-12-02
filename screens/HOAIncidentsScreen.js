import React from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { useDataContext } from "../AppContext";

export default function HOAIncidentsScreen({ go }) {
  const { getIncidents, updateIncidentStatus } = useDataContext();
  const incs = getIncidents();

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title="HOA - Incidents" onBack={() => go("hoa-dashboard")} />
      <View style={{ height: 12 }} />
      {incs.map((inc) => (
        <Card key={inc.id} style={{ marginBottom: 12 }}>
          <Text style={{ fontWeight: "700" }}>{inc.id}</Text>
          <Text style={{ color: "#334155", marginTop: 4 }}>{inc.desc}</Text>
          <Text style={{ color: "#475569", marginTop: 6 }}>{inc.date} at {inc.time}</Text>
          <Text style={{ marginTop: 6, fontWeight: "700" }}>{inc.status}</Text>
          <View style={{ height: 8 }} />
          <View style={{ flexDirection: "row", gap: 8 }}>
            <SmallButton 
              onPress={() => { 
                updateIncidentStatus(inc.id, "Action Required"); 
                Alert.alert("Updated", "Marked as Action Required"); 
              }}
            >
              Flag
            </SmallButton>
            <SmallButton 
              onPress={() => { 
                updateIncidentStatus(inc.id, "Closed"); 
                Alert.alert("Updated", "Marked as Closed"); 
              }} 
              style={{ backgroundColor: "#10b981" }}
            >
              Close
            </SmallButton>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}