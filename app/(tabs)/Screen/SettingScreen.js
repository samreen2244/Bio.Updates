import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function SettingsScreen() {
  const options = [
    { title: "Account", icon: "person-outline" },
    { title: "Privacy", icon: "lock-closed-outline" },
    { title: "Notifications", icon: "notifications-outline" },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Settings</Text>

      {options.map((item, i) => (
        <TouchableOpacity
          key={i}
          style={[styles.row, i < options.length - 1 && styles.border]}
          activeOpacity={0.6}
        >
          <View style={styles.rowLeft}>
            <Ionicons name={item.icon} size={22} color="#333" />
            <Text style={styles.text}>{item.title}</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#999" />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", padding: 15 },
  header: { fontSize: 26, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
  },
  border: { borderBottomWidth: 1, borderBottomColor: "#ddd" },
  rowLeft: { flexDirection: "row", alignItems: "center" },
  text: { marginLeft: 10, fontSize: 16, color: "#333" },
});
