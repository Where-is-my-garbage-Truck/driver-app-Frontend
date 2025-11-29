/**
 * Dashboard Screen (Expo React Native Version)
 */

import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import {
  Battery,
  CheckCircle,
  MapPin,
  Power,
  Truck,
  Wifi,
} from "lucide-react-native"; // ✅ correct for Expo

export default function DashboardScreen() {
  const [isTracking, setIsTracking] = useState(false);
  const [locationCount, setLocationCount] = useState(234);

  useEffect(() => {
    let interval: any;
    if (isTracking) {
      interval = setInterval(() => {
        setLocationCount((p) => p + 1);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isTracking]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Status Header */}
        <View style={styles.statusCard}>
          <View style={styles.statusRow}>
            <View
              style={[
                styles.statusDot,
                { backgroundColor: isTracking ? "#22C55E" : "#EF4444" },
              ]}
            />
            <Text style={styles.statusText}>
              STATUS:{" "}
              <Text
                style={{ color: isTracking ? "#22C55E" : "#EF4444", fontWeight: "bold" }}
              >
                {isTracking ? "TRACKING" : "STOPPED"}
              </Text>
            </Text>
          </View>

          <Truck size={26} color="#64748B" />
        </View>

        {/* Main Button */}
        <View style={styles.mainButtonWrapper}>
          <TouchableOpacity
            onPress={() => setIsTracking(!isTracking)}
            style={[
              styles.mainButton,
              {
                backgroundColor: isTracking ? "#FEE2E2" : "#DCFCE7",
                borderColor: isTracking ? "#FCA5A5" : "#86EFAC",
              },
            ]}
          >
            <Power
              size={60}
              color={isTracking ? "#EF4444" : "#22C55E"}
            />

            <Text
              style={[
                styles.mainButtonText,
                { color: isTracking ? "#EF4444" : "#22C55E" },
              ]}
            >
              {isTracking ? "STOP TRIP" : "START TRIP"}
            </Text>
          </TouchableOpacity>

          <Text style={styles.syncText}>
            {isTracking ? "Syncing..." : "Tap to start tracking"}
          </Text>
        </View>

        {/* Metrics */}
        <View style={styles.metricsCard}>
          <View style={styles.metricRow}>
            <View style={styles.metricItem}>
              <View style={[styles.iconBox, { backgroundColor: "#DBEAFE" }]}>
                <Wifi size={20} color="#3B82F6" />
              </View>
              <View>
                <Text style={styles.metricLabel}>Network</Text>
                <Text style={styles.metricValue}>Good</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.metricItem}>
              <View style={[styles.iconBox, { backgroundColor: "#DCFCE7" }]}>
                <Battery size={20} color="#22C55E" />
              </View>
              <View>
                <Text style={styles.metricLabel}>Battery</Text>
                <Text style={styles.metricValue}>80%</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Location Count */}
        <View style={styles.locationCard}>
          <View style={styles.metricItem}>
            <View style={[styles.iconBox, { backgroundColor: "#F3E8FF" }]}>
              <MapPin size={20} color="#A855F7" />
            </View>
            <View>
              <Text style={styles.metricLabel}>Locations</Text>
              <Text style={styles.locationValue}>{locationCount}</Text>
            </View>
          </View>

          <View style={styles.queueRow}>
            <Text style={styles.queueLabel}>Offline Queue:</Text>
            <Text style={styles.queueValue}>0</Text>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.activitySection}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>

          {[
            { text: "Sync successful", time: "10:30 AM", color: "#3B82F6" },
            { text: "Trip Started", time: "8:00 AM", color: "#22C55E" },
            { text: "Trip Stopped", time: "Yesterday", color: "#EF4444" },
          ].map((item, i) => (
            <View key={i} style={styles.activityItem}>
              <View
                style={[styles.activityDot, { backgroundColor: item.color }]}
              />
              <View style={{ flex: 1 }}>
                <Text style={styles.activityText}>{item.text}</Text>
                <Text style={styles.activityTime}>{item.time}</Text>
              </View>

              {item.text.includes("Sync") && (
                <CheckCircle size={16} color="#22C55E" />
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* Styles */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  scroll: { padding: 20, paddingBottom: 120 },

  statusCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 30,
  },
  statusRow: { flexDirection: "row", alignItems: "center" },
  statusDot: { width: 12, height: 12, borderRadius: 6, marginRight: 12 },
  statusText: { fontSize: 14, fontWeight: "600", color: "#475569" },

  /* Main button */
  mainButtonWrapper: { alignItems: "center", marginBottom: 30 },
  mainButton: {
    width: 180,
    height: 180,
    borderRadius: 90,
    borderWidth: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  mainButtonText: { marginTop: 15, fontSize: 22, fontWeight: "900" },
  syncText: { marginTop: 16, fontSize: 14, color: "#64748B" },

  /* Metrics */
  metricsCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 20,
  },
  metricRow: { flexDirection: "row", alignItems: "center" },
  metricItem: { flexDirection: "row", alignItems: "center", flex: 1 },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  metricLabel: { fontSize: 12, color: "#6B7280" },
  metricValue: { fontSize: 16, fontWeight: "bold" },
  divider: { width: 1, height: 30, backgroundColor: "#E2E8F0", marginHorizontal: 16 },

  /* Location */
  locationCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 30,
  },
  locationValue: { fontSize: 26, fontWeight: "bold" },
  queueRow: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#F1F5F9",
    padding: 10,
    borderRadius: 6,
  },
  queueLabel: { fontSize: 12, color: "#6B7280" },
  queueValue: { fontSize: 12, fontWeight: "bold" },

  /* Activity */
  activitySection: {},
  sectionTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 12 },
  activityItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    marginBottom: 10,
  },
  activityDot: { width: 8, height: 8, borderRadius: 4, marginRight: 12 },
  activityText: { fontSize: 14, fontWeight: "500" },
  activityTime: { fontSize: 12, color: "#94A3B8" },
});
