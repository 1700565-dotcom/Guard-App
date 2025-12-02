// GuardDashboardScreen.js
import React from "react";
import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { useDataContext } from "../AppContext";
import { styles, COLORS } from "../components/styles";

export default function GuardDashboardScreen({ go }) {
  const { getIncidents } = useDataContext();
  const incs = getIncidents();

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title="Guard Dashboard" onBack={() => go("roles")} />
      <View style={{ height: 12 }} />
      <Card style={{ padding: 12 }}>
        <Text style={{ fontSize: 20, fontWeight: "700" }}>Manage incidents and monitor security feeds.</Text>
      </Card>
      <View style={{ height: 12 }} />
      <SmallButton onPress={() => go("hoa-approvals")} style={{ backgroundColor: "#10b981" }}>
        Manage Visitor Approvals
      </SmallButton>
      <View style={{ height: 12 }} />
      <View style={{ flexDirection: "row", gap: 12 }}>
        <TouchableOpacity style={[styles.tab, { backgroundColor: COLORS.muted }]} onPress={() => go("guard-incidents")}>
          <Text>Incident Reports</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.tab]} onPress={() => go("ai-monitor")}>
          <Text>AI Security Monitor</Text>
        </TouchableOpacity>
      </View>
      <View style={{ height: 12 }} />
      <Card>
        <Text style={{ fontWeight: "700" }}>Recent Incident Reports</Text>
        <Text style={{ color: "#475569", marginTop: 8 }}>A log of all reported incidents within the community.</Text>
      </Card>
      <View style={{ height: 12 }} />
      {incs.slice(0, 4).map((inc) => (
        <Card key={inc.id} style={{ marginBottom: 12 }}>
          <Text style={{ fontWeight: "700" }}>{inc.id}</Text>
          <Text style={{ color: "#334155", marginTop: 4 }}>{inc.desc}</Text>
          <Text style={{ color: "#475569", marginTop: 6 }}>{inc.date} at {inc.time}</Text>
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 8 }}>
            <Text>{inc.homeowner}</Text>
            <Text style={{ color: "#334155", fontWeight: "700" }}>{inc.status}</Text>
          </View>
        </Card>
      ))}
      <View style={{ height: 12 }} />
      <SmallButton onPress={() => go("guard-incidents")}>View Incidents</SmallButton>
    </ScrollView>
  );
}