import React, { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import JobDetailsScreen from "./src/screens/JobDetailsScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";
import HomeScreen from "./src/screens/HomeScreen";
import SavedJobsScreen from "./src/screens/SavedJobsScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import { getSession } from "./src/storage/authStorage";

const Stack = createNativeStackNavigator();

export default function App() {
  const [loading, setLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState("Login");

  useEffect(() => {
    (async () => {
      const session = await getSession();
      setInitialRoute(session ? "Home" : "Login");
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName={initialRoute} screenOptions={{ headerTitleAlign: "center" }}>
        <Stack.Screen name="Login" component={LoginScreen} options={{ title: "JobApp - Login" }} />
        <Stack.Screen name="Register" component={RegisterScreen} options={{ title: "Create Account" }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "JobApp" }} />
        <Stack.Screen name="JobDetails" component={JobDetailsScreen} options={{ title: "Job Details" }} />
        <Stack.Screen name="SavedJobs" component={SavedJobsScreen} options={{ title: "Saved Jobs" }} />
        <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: "Profile" }} />


      </Stack.Navigator>
    </NavigationContainer>
  );
}