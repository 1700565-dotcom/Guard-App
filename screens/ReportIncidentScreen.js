// screens/ReportIncidentScreen.js
import React, { useState } from "react";
import { ScrollView, View, Text, TextInput, Alert } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { useDataContext } from "../AppContext";
import { styles } from "../components/styles";

export default function ReportIncidentScreen({ go }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const { createIncident, getCurrentUser } = useDataContext();
  const currentUser = getCurrentUser();

  function handleCreate() {
    if (!description && !title) {
      Alert.alert("Error", "Please add a title or description.");
      return;
    }
    const desc = title ? `${title} — ${description}` : description;
    const res = createIncident({ 
      desc, 
      homeowner: currentUser?.role === "Homeowner" ? `${currentUser.firstName} ${currentUser.lastName}` : "N/A", 
      reporterId: currentUser?.id 
    });
    if (res.ok) {
      Alert.alert("Success", "Incident created.");
      setTitle("");
      setDescription("");
      go("home");
    } else {
      Alert.alert("Error", res.message);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title="Create Incident Report" onBack={() => go("homeowner-login")} />
      <Card>
        <Text style={{ fontWeight: "700", fontSize: 18 }}>Create Incident Report</Text>
        <Text style={{ color: "#64748b", marginTop: 6 }}>Report any security concerns or issues. This will be sent to the security team.</Text>
        <View style={{ height: 12 }} />
        <TextInput placeholder="Report Title" value={title} onChangeText={setTitle} style={styles.input} />
        <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={[styles.input, { height: 120 }]} multiline />
        <SmallButton onPress={handleCreate} style={{ marginTop: 12 }}>Create Report</SmallButton>
      </Card>
    </ScrollView>
  );
}