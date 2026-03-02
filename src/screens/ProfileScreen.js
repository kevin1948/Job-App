import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Platform,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import AsyncStorage from "@react-native-async-storage/async-storage";

const PROFILE_KEY = "jobapp_profile";

export default function ProfileScreen() {
  const [photoUri, setPhotoUri] = useState(null);
  const [resume, setResume] = useState(null); // { name, uri }

  useEffect(() => {
    (async () => {
      const data = await AsyncStorage.getItem(PROFILE_KEY);
      if (data) {
        const saved = JSON.parse(data);
        setPhotoUri(saved.photoUri || null);
        setResume(saved.resume || null);
      }
    })();
  }, []);

  const saveProfile = async (nextPhotoUri, nextResume) => {
    await AsyncStorage.setItem(
      PROFILE_KEY,
      JSON.stringify({
        photoUri: nextPhotoUri ?? photoUri,
        resume: nextResume ?? resume,
      })
    );
  };

  const pickPhoto = async () => {
    // permission needed mostly for mobile
    if (Platform.OS !== "web") {
      const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (perm.status !== "granted") return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
      allowsEditing: true,
    });

    if (!result.canceled) {
      const uri = result.assets[0].uri;
      setPhotoUri(uri);
      await saveProfile(uri, null);
    }
  };

  const pickResume = async () => {
    const result = await DocumentPicker.getDocumentAsync({
      type: [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ],
      copyToCacheDirectory: true,
      multiple: false,
    });

    if (!result.canceled) {
      const file = {
        name: result.assets[0].name,
        uri: result.assets[0].uri,
      };
      setResume(file);
      await saveProfile(null, file);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your Profile</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Profile Photo</Text>

        {photoUri ? (
          <Image source={{ uri: photoUri }} style={styles.photo} />
        ) : (
          <View style={[styles.photo, styles.photoPlaceholder]}>
            <Text>No photo</Text>
          </View>
        )}

        <TouchableOpacity style={styles.btn} onPress={pickPhoto}>
          <Text style={styles.btnText}>Upload / Change Photo</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Resume</Text>

        <Text style={styles.fileText}>
          {resume?.name ? `Selected: ${resume.name}` : "No resume selected"}
        </Text>

        <TouchableOpacity style={styles.btn2} onPress={pickResume}>
          <Text style={styles.btnText}>Upload Resume (PDF/DOC)</Text>
        </TouchableOpacity>
      </View>

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f8fafc" },
  title: { fontSize: 24, fontWeight: "900", marginBottom: 12 },
  card: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginBottom: 14,
  },
  label: { fontWeight: "900", marginBottom: 10, fontSize: 16 },
  photo: { width: 120, height: 120, borderRadius: 60, marginBottom: 12 },
  photoPlaceholder: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eef2ff",
  },
  btn: {
    backgroundColor: "#2563EB",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  btn2: {
    backgroundColor: "#16A34A",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  btnText: { color: "white", fontWeight: "900" },
  fileText: { fontWeight: "700" },
  note: { marginTop: 8, fontSize: 12 },
});