/**
 * Alerts Screen (Expo React Native Version)
 */

import React from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from "react-native";

import { Info, Signal } from "lucide-react-native"; // ✅ Correct for Expo

export default function AlertsScreen() {
  // Temporary sample alerts
  const alerts = [
    {
      id: 1,
      title: "Daily Start Time",
      message: "Please start your trip by 8:00 AM.",
      time: "Today",
      type: "info",
    },
    {
      id: 2,
      title: "Sync Complete",
      message: "Your trip data was synced successfully.",
      time: "10 mins ago",
      type: "info",
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Alerts</Text>
      </View>

      {/* Alerts List */}
      <ScrollView contentContainerStyle={styles.list}>
        {alerts.map((alert) => (
          <View key={alert.id} style={styles.card}>
            {/* Blue bar on left */}
            <View style={styles.bar} />

            {/* Icon */}
            <View style={styles.iconContainer}>
              {alert.id === 1 ? (
                <Info size={20} color="#3B82F6" />
              ) : (
                <Signal size={20} color="#3B82F6" />
              )}
            </View>

            {/* Text */}
            <View style={styles.content}>
              <View style={styles.cardHeader}>
                <Text style={styles.title}>{alert.title}</Text>
                <Text style={styles.time}>{alert.time}</Text>
              </View>

              <Text style={styles.message}>{alert.message}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

/* Styles */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  header: {
    padding: 20,
    paddingBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1E293B",
  },
  list: {
    padding: 16,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#EFF6FF",
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#DBEAFE",
    padding: 16,
    paddingLeft: 20,
    position: "relative",
    alignItems: "center",
  },
  bar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: "#3B82F6",
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1E293B",
  },
  time: {
    fontSize: 10,
    color: "#64748B",
  },
  message: {
    fontSize: 12,
    color: "#475569",
    lineHeight: 18,
  },
});
