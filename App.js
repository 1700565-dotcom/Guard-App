// App.js
import React, { useState } from "react";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DataProvider } from "./AppContext";
import { styles } from "./components/styles";

// Import all screens
import LandingScreen from "./screens/LandingScreen";
import RoleSelectionScreen from "./screens/RoleSelectionScreen";
import LoginScreen from "./screens/LoginScreen";
import SignupScreen from "./screens/SignupScreen";
import GuardDashboardScreen from "./screens/GuardDashboardScreen";
import AppointmentScreen from "./screens/AppointmentScreen";
import ReportIncidentScreen from "./screens/ReportIncidentScreen";
import IncidentListScreen from "./screens/IncidentListScreen";
import SecurityMonitorScreen from "./screens/SecurityMonitorScreen";
import HOADashboardScreen from "./screens/HOADashboardScreen";
import HOAApprovalsScreen from "./screens/HOAApprovalsScreen";
import HOAIncidentsScreen from "./screens/HOAIncidentsScreen";
import HOACreateUserScreen from "./screens/HOACreateUserScreen";

export default function App() {
  const [page, setPage] = useState("home");
  const go = (p) => setPage(p);

  return (
    <DataProvider>
      {/* Modern SafeAreaView from react-native-safe-area-context */}
      <SafeAreaView style={styles.root} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="dark-content" />
        
        {/* Landing & Role Selection */}
        {page === "home" && <LandingScreen go={go} />}
        {page === "roles" && <RoleSelectionScreen go={go} />}
        
        {/* Login Screens */}
        {page === "visitor-login" && <LoginScreen role="Visitor" go={go} next="visitor-appointment" />}
        {page === "guard-login" && <LoginScreen role="Guard" go={go} next="guard-dashboard" />}
        {page === "homeowner-login" && <LoginScreen role="Homeowner" go={go} next="homeowner-report" />}
        {page === "hoa-login" && <LoginScreen role="HOA" go={go} next="hoa-dashboard" />}
        
        {/* Visitor Screens */}
        {page === "visitor-register" && <SignupScreen go={go} />}
        {page === "visitor-appointment" && <AppointmentScreen go={go} />}
        
        {/* Guard Screens */}
        {page === "guard-dashboard" && <GuardDashboardScreen go={go} />}
        {page === "guard-incidents" && <IncidentListScreen go={go} />}
        {page === "ai-monitor" && <SecurityMonitorScreen go={go} />}
        
        {/* Homeowner Screens */}
        {page === "homeowner-report" && <ReportIncidentScreen go={go} />}
        
        {/* HOA Screens */}
        {page === "hoa-dashboard" && <HOADashboardScreen go={go} />}
        {page === "hoa-approvals" && <HOAApprovalsScreen go={go} />}
        {page === "hoa-incidents" && <HOAIncidentsScreen go={go} />}
        {page === "hoa-create-user" && <HOACreateUserScreen go={go} />}
      </SafeAreaView>
    </DataProvider>
  );
}
