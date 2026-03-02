const BASE_URL = "https://remotive.com/api/remote-jobs";

export async function fetchJobs(search = "") {
  const url = search ? `${BASE_URL}?search=${encodeURIComponent(search)}` : BASE_URL;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch jobs");

  const data = await res.json();
  return data.jobs || [];
}