import { StatusBar } from "expo-status-bar";
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";

const features = [
  "Phone-first hospital and patient flows",
  "Seller dashboard and product updates",
  "Chat, OTP login, and Firebase-ready app structure"
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.heroCard}>
          <Text style={styles.kicker}>Medilink Mobile</Text>
          <Text style={styles.title}>Fresh Expo repository for mobile development.</Text>
          <Text style={styles.subtitle}>
            This app is separated from the web project so we can build mobile features cleanly and
            push them to a dedicated repository.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Planned foundation</Text>
          {features.map((item) => (
            <View key={item} style={styles.featureItem}>
              <View style={styles.featureDot} />
              <Text style={styles.featureText}>{item}</Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Next steps</Text>
          <Text style={styles.stepText}>1. Install dependencies with `npm install`.</Text>
          <Text style={styles.stepText}>2. Run `npm start` and open Expo Go on your mobile.</Text>
          <Text style={styles.stepText}>3. Add Firebase auth, API wiring, and role-based screens.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f3efe7"
  },
  container: {
    padding: 24,
    gap: 20
  },
  heroCard: {
    backgroundColor: "#103d35",
    borderRadius: 24,
    padding: 24
  },
  kicker: {
    color: "#9fd7c7",
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1
  },
  title: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 12
  },
  subtitle: {
    color: "#d8efe8",
    fontSize: 16,
    lineHeight: 24,
    marginTop: 12
  },
  section: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 20
  },
  sectionTitle: {
    color: "#103d35",
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 14
  },
  featureItem: {
    alignItems: "center",
    flexDirection: "row",
    marginBottom: 12
  },
  featureDot: {
    backgroundColor: "#ff8a5b",
    borderRadius: 999,
    height: 10,
    marginRight: 12,
    width: 10
  },
  featureText: {
    color: "#24403b",
    flex: 1,
    fontSize: 15,
    lineHeight: 22
  },
  stepText: {
    color: "#24403b",
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 8
  }
});
