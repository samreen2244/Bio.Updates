// import ProfileScreen from '.(tabs)/Screen/ProfileScreen';
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const ProfileScreen=()=> {
  return (

    <View style={styles.container}>
      {/* Profile Image + Name */}
      <Image source={{ uri: "https://i.pravatar.cc/150" }} style={styles.image} />
      <Text style={styles.name}>John Doe</Text>
      <Text style={styles.tagline}>React Native Developer</Text>

      {/* Edit Button */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Edit Profile</Text>
      </TouchableOpacity>
        <ProfileScreen/>

      {/* Info Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>User Info</Text>
        <Text style={styles.text}>📧 Email: johndoe@email.com</Text>
        <Text style={styles.text}>📱 Phone: +92 300 1234567</Text>
        <Text style={styles.text}>🏠 Address: Karachi, Pakistan</Text>
      </View>
    </View>
  
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", padding: 20, backgroundColor: "#f5f6fa" },
  image: { width: 100, height: 100, borderRadius: 50, marginBottom: 10 }, // Circular
  name: { fontSize: 22, fontWeight: "bold", color: "#333" },
  tagline: { fontSize: 14, color: "#777", marginBottom: 10 },
  button: { backgroundColor: "#007BFF", padding: 10, borderRadius: 20, elevation: 3, marginBottom: 20 },
  buttonText: { color: "#fff", fontWeight: "600" },
  card: { backgroundColor: "#fff", width: "100%", borderRadius: 10, padding: 15, elevation: 2 },
  cardTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 8 },
  text: { fontSize: 14, color: "#555", marginBottom: 5 },
});
export default ProfileScreen;