import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";

export default function JobCard({ job, onPress, onSavePress, saved }) {
  return (
    <Animated.View entering={FadeInUp.duration(400)}>
      <View style={styles.card}>
        <TouchableOpacity onPress={onPress}>
          <Text style={styles.title} numberOfLines={2}>{job.title}</Text>
          <Text style={styles.company}>{job.company_name}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.saveBtn} onPress={onSavePress}>
          <Text style={styles.saveText}>{saved ? "Saved ✅" : "Save"}</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  title: { fontSize: 16, fontWeight: "900" },
  company: { marginTop: 6, fontWeight: "700" },
  saveBtn: {
    marginTop: 10,
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#2563EB",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },
  saveText: { fontWeight: "800" },
});