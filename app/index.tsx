import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

export default function SplashScreen() {
  
  useEffect(() => {
    // 1. Simulate a loading process (checking login status, fetching data, etc.)
    const timer = setTimeout(() => {
      
      // 2. Navigate to the Onboarding screen
      // (Change this to '/main/dashboard' if you want to skip login for testing)
      router.replace('/auth/onboarding'); 
      
    }, 2500); // 2.5 seconds delay

    return () => clearTimeout(timer); // Cleanup timer if user closes app
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.title}>Smart QuizApp</Text>
      <ActivityIndicator size="large" color="white" style={{ marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#4c669f', // Matches your blue background
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 20,
  },
});