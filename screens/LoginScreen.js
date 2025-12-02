import React, { useState } from "react";
import { ScrollView, View, Text, TextInput, Alert } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { useDataContext } from "../AppContext";
import { styles } from "../components/styles";

export default function LoginScreen({ role, go, next }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useDataContext();

  function handleLogin() {
    const res = login({ username, password, asRole: role === "Visitor" ? undefined : role });
    if (res.ok) {
      Alert.alert("Success", `Welcome ${res.user.firstName}`);
      go(next);
    } else {
      Alert.alert("Login failed", res.message);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title={`${role} Login`} onBack={() => go("roles")} />
      <Card>
        <Text style={{ fontWeight: "700", fontSize: 18 }}>{role} Login</Text>
        <Text style={{ color: "#64748b", marginTop: 6 }}>Enter your credentials to continue</Text>
        <View style={{ height: 12 }} />
        <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input} />
        <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
        <SmallButton onPress={handleLogin} style={{ marginTop: 12 }}>Login</SmallButton>
      </Card>
      {role === "Visitor" && (
        <View style={{ marginTop: 12, alignItems: "center" }}>
          <Text style={{ color: "#64748b" }}>Don't have an account?</Text>
          <SmallButton onPress={() => go("visitor-register")} style={{ marginTop: 6 }}>Register here</SmallButton>
        </View>
      )}
    </ScrollView>
  );
}