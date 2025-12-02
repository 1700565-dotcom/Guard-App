import React from "react";
import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { styles, COLORS } from "../components/styles";

export default function RoleSelectionScreen({ go }) {
  const roles = [
    { name: "Visitor", desc: "Register, log in, and create appointments.", key: "visitor-login", icon: "🧑" },
    { name: "Guard", desc: "Monitor activity and manage security incidents.", key: "guard-login", icon: "🛡️" },
    { name: "Homeowner", desc: "Manage visitors and report incidents.", key: "homeowner-login", icon: "🏠" },
    { name: "Developer/HOA", desc: "Oversee community security and analytics.", key: "hoa-login", icon: "🏢" },
  ];

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title="Select Your Role" onBack={() => go("home")} />
      <View style={{ height: 12 }} />
      <Text style={{ color: "#64748b", marginBottom: 12 }}>Choose your access level to proceed.</Text>
      {roles.map((r) => (
        <TouchableOpacity
          key={r.name}
          onPress={() => go(r.key)}
          style={[styles.card, { marginBottom: 12, flexDirection: "row", alignItems: "center", padding: 16 }]}
        >
          <View style={{ backgroundColor: "#F0E6FF", padding: 10, borderRadius: 999, marginRight: 12 }}>
            <Text>{r.icon}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontWeight: "700", fontSize: 16 }}>{r.name}</Text>
            <Text style={{ color: "#64748b" }}>{r.desc}</Text>
          </View>
        </TouchableOpacity>
      ))}
      <View style={{ marginTop: 20, alignItems: "center" }}>
        <SmallButton onPress={() => go("home")} style={{ backgroundColor: "#fff", borderWidth: 1, borderColor: COLORS.primary }}>
          Back to Home
        </SmallButton>
      </View>
    </ScrollView>
  );
}