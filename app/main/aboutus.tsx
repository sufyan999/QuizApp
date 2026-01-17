import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>About Us</Text>
        <View style={{ width: 40 }} /> {/* Spacer */}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        
        {/* App Logo & Version */}
        <View style={styles.logoSection}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>Q</Text>
          </View>
          <Text style={styles.appName}>QuizMaster</Text>
          <Text style={styles.version}>Version 1.0.0</Text>
        </View>

        {/* Description */}
        <View style={styles.card}>
          <Text style={styles.description}>
            QuizMaster is the ultimate trivia app designed to test your knowledge across various categories like Science, History, Sports, and more.
            {'\n'}{'\n'}
            Our mission is to make learning fun and accessible for everyone. Challenge yourself, track your progress, and become a quiz master today!
          </Text>
        </View>

        {/* Developer Info */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Contact & Support</Text>
          
          <TouchableOpacity 
            style={styles.row} 
            onPress={() => Linking.openURL('mailto:support@quizmaster.com')}
          >
            <Ionicons name="mail-outline" size={24} color="#6C63FF" />
            <Text style={styles.rowText}>support@quizmaster.com</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.row} 
            onPress={() => Linking.openURL('https://twitter.com')}
          >
            <Ionicons name="globe-outline" size={24} color="#6C63FF" />
            <Text style={styles.rowText}>www.quizmaster.com</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={styles.copyright}>© 2026 QuizMaster Inc.</Text>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingTop: 50, 
    paddingHorizontal: 20, 
    paddingBottom: 20 
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1F2937' },
  backBtn: { padding: 8, backgroundColor: 'white', borderRadius: 12 },

  content: { padding: 20 },
  
  logoSection: { alignItems: 'center', marginBottom: 30 },
  logoCircle: {
    width: 80,
    height: 80,
    backgroundColor: '#6C63FF',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
    elevation: 5,
  },
  logoText: { fontSize: 40, fontWeight: 'bold', color: 'white' },
  appName: { fontSize: 24, fontWeight: 'bold', color: '#1F2937' },
  version: { fontSize: 14, color: '#9CA3AF', marginTop: 5 },

  card: { backgroundColor: 'white', borderRadius: 20, padding: 20, marginBottom: 20 },
  description: { fontSize: 16, color: '#4B5563', lineHeight: 24 },
  
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#1F2937' },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  rowText: { fontSize: 16, color: '#374151', marginLeft: 15 },

  copyright: { textAlign: 'center', color: '#9CA3AF', fontSize: 12, marginTop: 10 },
});