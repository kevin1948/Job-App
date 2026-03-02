import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  Modal,
  Pressable,
} from "react-native";

import { clearSession } from "../storage/authStorage";
import { fetchJobs } from "../services/jobsApi";
import JobCard from "../components/JobCard";
import { toggleSaveJob, getSavedJobs } from "../storage/savedJobsStorage";

export default function HomeScreen({ navigation }) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [savedIds, setSavedIds] = useState(new Set());
  const [menuOpen, setMenuOpen] = useState(false);

  const load = async (q = "") => {
    try {
      setLoading(true);
      const data = await fetchJobs(q);
      setJobs(data);
    } catch (e) {
      console.log(e);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    (async () => {
      const saved = await getSavedJobs();
      setSavedIds(new Set(saved.map((j) => String(j.id))));
    })();
  }, []);

  const logout = async () => {
    setMenuOpen(false);
    await clearSession();
    navigation.replace("Login");
  };

  const onSearch = () => {
    load(search.trim());
  };

  const showSavedMessage = (title) => {
    if (Platform.OS === "web") window.alert(`Saved ✅\n${title}`);
    else Alert.alert("Saved ✅", title);
  };

  const onToggleSave = async (job) => {
    const result = await toggleSaveJob(job);
    setSavedIds(new Set(result.updated.map((j) => String(j.id))));
    if (result.savedNow) showSavedMessage(job.title);
  };

  const goProfile = () => {
    setMenuOpen(false);
    navigation.navigate("Profile");
  };

  const goSaved = () => {
    setMenuOpen(false);
    navigation.navigate("SavedJobs");
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerRow}>
        <Text style={styles.header}>Jobs</Text>

        <TouchableOpacity style={styles.menuBtn} onPress={() => setMenuOpen(true)}>
          <Text style={styles.menuIcon}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* DROPDOWN MENU */}
      <Modal visible={menuOpen} transparent animationType="fade" onRequestClose={() => setMenuOpen(false)}>
        {/* tap outside to close */}
        <Pressable style={styles.backdrop} onPress={() => setMenuOpen(false)}>
          <View />
        </Pressable>

        <View style={styles.menuCard}>
          <TouchableOpacity style={styles.menuItem} onPress={goProfile}>
            <Text style={styles.menuText}>Profile</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem} onPress={goSaved}>
            <Text style={styles.menuText}>Saved Jobs</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          <TouchableOpacity style={styles.menuItem} onPress={logout}>
            <Text style={[styles.menuText, styles.logoutText]}>Logout</Text>
          </TouchableOpacity>
        </View>
      </Modal>

      {/* SEARCH */}
      <View style={styles.searchRow}>
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search (react, java, ui...)"
          style={styles.input}
          onSubmitEditing={onSearch}
          returnKeyType="search"
        />
        <TouchableOpacity style={styles.searchBtn} onPress={onSearch}>
          <Text style={styles.searchBtnText}>Search</Text>
        </TouchableOpacity>
      </View>

      {/* JOB LIST */}
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" />
          <Text style={{ marginTop: 10 }}>Loading jobs...</Text>
        </View>
      ) : (
        <FlatList
          data={jobs}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ paddingBottom: 20 }}
          renderItem={({ item }) => (
            <JobCard
              job={item}
              saved={savedIds.has(String(item.id))}
              onPress={() => navigation.navigate("JobDetails", { job: item })}
              onSavePress={() => onToggleSave(item)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.center}>
              <Text>No jobs found.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f8fafc" },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  header: { fontSize: 26, fontWeight: "900" },

  menuBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
  },
  menuIcon: { fontSize: 22, fontWeight: "900" },

  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.25)",
  },
  menuCard: {
    position: "absolute",
    top: 70,
    right: 16,
    width: 200,
    backgroundColor: "white",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 6,
    overflow: "hidden",
  },
  menuItem: {
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  menuText: { fontWeight: "800", fontSize: 14 },
  divider: { height: 1, backgroundColor: "#e5e7eb", marginVertical: 4 },
  logoutText: { color: "#ef4444" },

  searchRow: { flexDirection: "row", gap: 10, marginBottom: 12 },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "white",
  },
  searchBtn: {
    paddingHorizontal: 14,
    borderRadius: 12,
    justifyContent: "center",
    backgroundColor: "#2563EB",
  },
  searchBtnText: { color: "white", fontWeight: "800" },

  center: { alignItems: "center", justifyContent: "center", paddingTop: 40 },
});