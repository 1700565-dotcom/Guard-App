import React from "react";
import { ScrollView, View, Text, Alert } from "react-native";
import { AppHeader, Card, SmallButton } from "../components/components";
import { useDataContext } from "../AppContext";

export default function HOAApprovalsScreen({ go }) {
  const { getPendingVisitors, approveVisitor, rejectVisitor, getCurrentUser } = useDataContext();
  const pending = getPendingVisitors();
  const currentUser = getCurrentUser();
  const isHOA = currentUser?.role === "HOA";
  const backPage = isHOA ? "hoa-dashboard" : "guard-dashboard";
  const title = isHOA ? "HOA Pending Visitor Approvals" : "Guard Visitor Approvals";

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppHeader title={title} onBack={() => go(backPage)} />
      <View style={{ height: 12 }} />
      {pending.length === 0 && <Card><Text>No pending visitors.</Text></Card>}
      {pending.map((v) => (
        <Card key={v.id} style={{ marginBottom: 12 }}>
          <Text style={{ fontWeight: "700" }}>{v.firstName} {v.lastName}</Text>
          <Text style={{ color: "#475569", marginTop: 6 }}>Username: {v.username}</Text>
          <Text style={{ color: "#475569", marginTop: 6 }}>ID: {v.validId ?? "N/A"}</Text>
          <View style={{ height: 8 }} />
          <View style={{ flexDirection: "row", gap: 8 }}>
            <SmallButton 
              onPress={() => { 
                approveVisitor(v.id); 
                Alert.alert("Approved", `${v.firstName} approved.`); 
              }} 
              style={{ backgroundColor: "#10b981" }}
            >
              Approve
            </SmallButton>
            <SmallButton 
              onPress={() => { 
                rejectVisitor(v.id); 
                Alert.alert("Rejected", `${v.firstName} rejected.`); 
              }} 
              style={{ backgroundColor: "#ef4444" }}
            >
              Reject
            </SmallButton>
          </View>
        </Card>
      ))}
    </ScrollView>
  );
}