import { StyleSheet, Platform } from "react-native";

export const COLORS = {
  background: "#F7F8FB",
  card: "#FFFFFF",
  primary: "#4B0082",
  primaryForeground: "#FFFFFF",
  muted: "#EAEAF0",
  accent: "#FFD700",
  destructive: "#E63946",
  foreground: "#0f1724",
  inputBorder: "#E6E6E9",
};

export const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    height: 60,
    paddingHorizontal: 12,
    alignItems: "center",
    justifyContent: "space-between",
    flexDirection: "row",
    borderBottomWidth: 0,
  },
  headerTitle: { fontSize: 18, fontWeight: "800", color: COLORS.foreground },
  headerBack: { width: 36, height: 36, justifyContent: "center", alignItems: "center" },
  headerBackText: { fontSize: 18 },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: Platform.OS === "ios" ? 0.05 : 0.12,
    shadowRadius: 8,
    elevation: 2,
  },
  heroTitle: { fontSize: 22, fontWeight: "900", color: COLORS.foreground },
  heroSubtitle: { marginTop: 8, color: "#475569" },
  statLabel: { color: "#64748b", fontSize: 12 },
  statValue: { fontWeight: "900", fontSize: 24, marginTop: 6 },
  statIcon: { fontSize: 28, opacity: 0.9 },
  btn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  btnText: {
    color: COLORS.primaryForeground,
    fontWeight: "700",
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: COLORS.muted,
  },
  tab: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.inputBorder,
  },
});