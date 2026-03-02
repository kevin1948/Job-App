import React, { useCallback, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getSavedJobs } from "../storage/savedJobsStorage";
import JobCard from "../components/JobCard";

export default function SavedJobsScreen({ navigation }) {
  const [saved, setSaved] = useState([]);

  const loadSaved = async () => {
    const data = await getSavedJobs();
    setSaved(data);
  };

  useFocusEffect(
    useCallback(() => {
      loadSaved();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Saved Jobs</Text>

      <FlatList
        data={saved}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <JobCard
            job={item}
            saved={true}
            onPress={() => navigation.navigate("JobDetails", { job: item })}
            onSavePress={() => {}}
          />
        )}
        ListEmptyComponent={
          <View style={styles.center}>
            <Text>No saved jobs yet. Go save some!</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f8fafc" },
  header: { fontSize: 26, fontWeight: "900", marginBottom: 12 },
  center: { paddingTop: 40, alignItems: "center" },
});