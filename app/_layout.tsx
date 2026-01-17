import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* The Splash Screen */}
      <Stack.Screen name="index" />
      
      {/* The Auth Folder (Login, Register) */}
      <Stack.Screen name="auth" />
      
      {/* The Main App (Dashboard, Profile) */}
      <Stack.Screen name="main" />
      
      {/* The Quiz Gameplay (Category, Play, Result) */}
      <Stack.Screen name="quiz" />
    </Stack>
  );
}