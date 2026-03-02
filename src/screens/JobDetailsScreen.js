import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";

export default function JobDetailsScreen({ route }) {
  const { job } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{job.title}</Text>
      <Text style={styles.company}>{job.company_name}</Text>

      <View style={styles.block}>
        <Text style={styles.label}>Location</Text>
        <Text style={styles.value}>{job.candidate_required_location || "Anywhere"}</Text>
      </View>

      <View style={styles.block}>
        <Text style={styles.label}>Type</Text>
        <Text style={styles.value}>{job.job_type}</Text>
      </View>

      <View style={styles.block}>
        <Text style={styles.label}>Category</Text>
        <Text style={styles.value}>{job.category}</Text>
      </View>

      <View style={styles.block}>
        <Text style={styles.label}>Description</Text>
        <Text style={styles.desc}>
          {stripHtml(job.description || "No description")}
        </Text>
      </View>
    </ScrollView>
  );
}

// Simple HTML stripper (Remotive description has html tags)
function stripHtml(html) {
  return html.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "900" },
  company: { marginTop: 6, fontSize: 16, fontWeight: "700" },
  block: { marginTop: 16 },
  label: { fontWeight: "800", marginBottom: 4 },
  value: { fontSize: 14 },
  desc: { fontSize: 14, lineHeight: 20 },
});