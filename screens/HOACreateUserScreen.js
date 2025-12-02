// screens/HOACreateUserScreen.js
import React, { useState } from "react";
import { ScrollView, View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { useDataContext } from "../AppContext";
import { styles, COLORS } from "../components/styles";

export default function HOACreateUserScreen({ go }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Homeowner");
  const { createInternalUser } = useDataContext();

  function handleCreate() {
    const res = createInternalUser({ firstName, lastName, username, password, role });
    if (res.ok) {
      Alert.alert("Success", res.message);
      setFirstName("");
      setLastName("");
      setUsername("");
      setPassword("");
    } else {
      Alert.alert("Error", res.message);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title={`Create ${role} Account`} onBack={() => go("hoa-dashboard")} />
      <Card>
        <Text style={{ fontWeight: "700", fontSize: 18 }}>New User Registration</Text>
        <Text style={{ color: "#64748b", marginTop: 6 }}>Create accounts for Homeowners and Guards.</Text>
        <View style={{ height: 12 }} />
        <View style={{ flexDirection: "row", gap: 8, marginBottom: 12 }}>
          {["Homeowner", "Guard"].map((r) => (
            <TouchableOpacity
              key={r}
              onPress={() => setRole(r)}
              style={[styles.btn, { flex: 1, backgroundColor: role === r ? COLORS.primary : COLORS.muted, height: 40 }]}
            >
              <Text style={{ color: role === r ? COLORS.primaryForeground : COLORS.foreground, fontWeight: "700" }}>
                {r}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ flexDirection: "row", gap: 8 }}>
          <TextInput placeholder="First name" value={firstName} onChangeText={setFirstName} style={[styles.input, { flex: 1 }]} />
          <TextInput placeholder="Last name" value={lastName} onChangeText={setLastName} style={[styles.input, { flex: 1 }]} />
        </View>
        <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input} />
        <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
        <SmallButton onPress={handleCreate} style={{ marginTop: 12 }}>Create Account</SmallButton>
      </Card>
    </ScrollView>
  );
}