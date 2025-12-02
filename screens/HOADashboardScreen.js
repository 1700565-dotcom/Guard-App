import React from "react";
import { ScrollView, View, Text } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { useDataContext } from "../AppContext";

export default function HOADashboardScreen({ go }) {
  const { getStats } = useDataContext();
  const stats = getStats();

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title="HOA / Developer Panel" onBack={() => go("roles")} />
      <View style={{ height: 12 }} />
      <Card style={{ padding: 12 }}>
        <Text style={{ fontSize: 20, fontWeight: "700" }}>Community Overview</Text>
        <Text style={{ color: "#475569", marginTop: 6 }}>Manage visitor approvals, incidents and view analytics.</Text>
      </Card>
      <View style={{ height: 12 }} />
      <View style={{ flexDirection: "row", gap: 12 }}>
        <Card style={{ flex: 1 }}>
          <Text style={{ fontWeight: "700" }}>Total Visitors</Text>
          <Text style={{ marginTop: 8, fontSize: 20, fontWeight: "900" }}>{stats.totalVisitors}</Text>
        </Card>
        <Card style={{ flex: 1 }}>
          <Text style={{ fontWeight: "700" }}>Pending</Text>
          <Text style={{ marginTop: 8, fontSize: 20, fontWeight: "900" }}>{stats.pendingApprovals}</Text>
        </Card>
      </View>
      <View style={{ height: 12 }} />
      <SmallButton onPress={() => go("hoa-approvals")}>Manage Approvals</SmallButton>
      <View style={{ height: 8 }} />
      <SmallButton onPress={() => go("hoa-incidents")}>Manage Incidents</SmallButton>
      <View style={{ height: 8 }} />
      <SmallButton onPress={() => go("hoa-create-user")} style={{ backgroundColor: "#50C878" }}>
        Create Homeowner/Guard Account
      </SmallButton>
    </ScrollView>
  );
}