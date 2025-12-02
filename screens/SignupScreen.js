import React, { useState } from "react";
import { ScrollView, View, Text, TextInput, Alert } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { useDataContext } from "../AppContext";
import { styles } from "../components/styles";

export default function SignupScreen({ go }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [validId, setValidId] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { registerVisitor } = useDataContext();

  function handleRegister() {
    const res = registerVisitor({ firstName, lastName, age, gender, validId, username, password });
    if (res.ok) {
      Alert.alert("Registered", res.message);
      go("visitor-login");
    } else {
      Alert.alert("Error", res.message);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title="Visitor Registration" onBack={() => go("visitor-login")} />
      <Card>
        <Text style={{ fontWeight: "700", fontSize: 18 }}>Visitor Registration</Text>
        <Text style={{ color: "#64748b", marginTop: 6 }}>Create your account to get started</Text>
        <View style={{ height: 12 }} />
        <View style={{ flexDirection: "row", gap: 8 }}>
          <TextInput placeholder="First name" value={firstName} onChangeText={setFirstName} style={[styles.input, { flex: 1 }]} />
          <TextInput placeholder="Last name" value={lastName} onChangeText={setLastName} style={[styles.input, { flex: 1 }]} />
        </View>
        <View style={{ height: 8 }} />
        <View style={{ flexDirection: "row", gap: 8 }}>
          <TextInput placeholder="Age" value={age} onChangeText={setAge} style={[styles.input, { flex: 1 }]} keyboardType="numeric" />
          <TextInput placeholder="Gender" value={gender} onChangeText={setGender} style={[styles.input, { flex: 1 }]} />
        </View>
        <TextInput placeholder="Valid ID Number" value={validId} onChangeText={setValidId} style={styles.input} />
        <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input} />
        <TextInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
        <SmallButton onPress={handleRegister} style={{ marginTop: 12 }}>Register</SmallButton>
      </Card>
    </ScrollView>
  );
}