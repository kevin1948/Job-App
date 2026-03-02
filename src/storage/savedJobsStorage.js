import AsyncStorage from "@react-native-async-storage/async-storage";

const SAVED_KEY = "jobapp_saved_jobs";

export async function getSavedJobs() {
  const data = await AsyncStorage.getItem(SAVED_KEY);
  return data ? JSON.parse(data) : [];
}

export async function isJobSaved(jobId) {
  const saved = await getSavedJobs();
  return saved.some((j) => String(j.id) === String(jobId));
}

export async function toggleSaveJob(job) {
  const saved = await getSavedJobs();
  const exists = saved.some((j) => String(j.id) === String(job.id));

  const updated = exists
    ? saved.filter((j) => String(j.id) !== String(job.id))
    : [job, ...saved];

  await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(updated));
  return { updated, savedNow: !exists };
}

export async function clearSavedJobs() {
  await AsyncStorage.removeItem(SAVED_KEY);
}