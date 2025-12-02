import React from "react";
import { ScrollView, View, Text } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { useDataContext } from "../AppContext";
import { styles, COLORS } from "../components/styles";

export default function LandingScreen({ go }) {
  const { getStats } = useDataContext();
  const stats = getStats();

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title="VillageGuard" />
      <View style={{ height: 20 }} />
      <Card style={{ padding: 20 }}>
        <Text style={styles.heroTitle}>Village Monitoring & Security System</Text>
        <Text style={styles.heroSubtitle}>
          Streamline visitor management with real-time monitoring, automated access control, and comprehensive security reporting.
        </Text>
        <SmallButton style={{ marginTop: 12, backgroundColor: COLORS.primary }} onPress={() => go("roles")}>
          Enter
        </SmallButton>
      </Card>
      <View style={{ height: 20 }} />
      <View style={{ flexDirection: "row", gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Card style={{ padding: 12 }}>
            <Text style={styles.statLabel}>Active Visitors</Text>
            <Text style={styles.statValue}>{stats.activeVisitors}</Text>
          </Card>
        </View>
        <View style={{ width: 12 }} />
        <View style={{ flex: 1 }}>
          <Card style={{ padding: 12 }}>
            <Text style={styles.statLabel}>Pending Approvals</Text>
            <Text style={styles.statValue}>{stats.pendingApprovals}</Text>
          </Card>
        </View>
      </View>
      <View style={{ height: 12 }} />
      <Card style={{ padding: 12 }}>
        <Text style={{ fontWeight: "700" }}>Today's Entries</Text>
        <Text style={{ color: "#475569", marginTop: 8 }}>{stats.activeVisitors} recorded today</Text>
      </Card>
      <View style={{ height: 24 }} />
      <View style={{ alignItems: "center" }}>
        <Text style={{ color: "#64748b" }}>© {new Date().getFullYear()} VillageGuard</Text>
      </View>
    </ScrollView>
  );
}