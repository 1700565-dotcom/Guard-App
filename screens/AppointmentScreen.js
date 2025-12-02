// screens/AppointmentScreen.js
import React, { useState } from "react";
import { ScrollView, View, Text, TextInput, Alert } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { useDataContext } from "../AppContext";
import { styles } from "../components/styles";

export default function AppointmentScreen({ go }) {
  const [homeownerName, setHomeownerName] = useState("");
  const [relationship, setRelationship] = useState("");
  const [purpose, setPurpose] = useState("");
  const { createAppointment, getCurrentUser } = useDataContext();
  const user = getCurrentUser();

  function handleCreate() {
    if (!homeownerName || !purpose) {
      Alert.alert("Error", "Please fill homeowner and purpose.");
      return;
    }
    const res = createAppointment({ visitorId: user.id, homeownerName, relationship, purpose });
    if (res.ok) {
      Alert.alert("Success", "Appointment created.");
      setHomeownerName("");
      setRelationship("");
      setPurpose("");
      go("home");
    } else {
      Alert.alert("Error", res.message);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title="Create Appointment" onBack={() => go("visitor-login")} />
      <Card>
        <Text style={{ fontWeight: "700", fontSize: 18 }}>Create Appointment</Text>
        <Text style={{ color: "#64748b", marginTop: 6 }}>Fill in the details to schedule your visit.</Text>
        <View style={{ height: 12 }} />
        <TextInput placeholder="Homeowner's Name" value={homeownerName} onChangeText={setHomeownerName} style={styles.input} />
        <TextInput placeholder="Relationship" value={relationship} onChangeText={setRelationship} style={styles.input} />
        <TextInput placeholder="Purpose" value={purpose} onChangeText={setPurpose} style={[styles.input, { height: 100 }]} multiline />
        <SmallButton onPress={handleCreate} style={{ marginTop: 12 }}>Create Appointment</SmallButton>
      </Card>
    </ScrollView>
  );
}