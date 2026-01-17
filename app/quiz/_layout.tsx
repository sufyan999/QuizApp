import { Stack } from 'expo-router';

export default function QuizLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="category" options={{ title: 'Select Topic', headerShown: true }} />
      <Stack.Screen name="play" options={{ gestureEnabled: false }} /> 
      <Stack.Screen name="result" options={{ gestureEnabled: false }} />
    </Stack>
  );
}