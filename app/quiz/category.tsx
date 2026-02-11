import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator, Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// 1. Import Firebase
import { collection, getCountFromServer } from 'firebase/firestore';
import { db } from '../../firebaseConfig';

export default function CategoryDetailScreen() {
  // Get ID and Name passed from Dashboard
  const { id, name } = useLocalSearchParams(); 

  const [questionCount, setQuestionCount] = useState(0);
  const [loading, setLoading] = useState(true);

  // 2. Fetch Question Count
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        if (!id) return;

        // Reference to the subcollection "questions" inside this quiz
        const questionsColl = collection(db, "quizzes", id as string, "questions");
        
        // Get the real count
        const snapshot = await getCountFromServer(questionsColl);
        setQuestionCount(snapshot.data().count);

      } catch (error) {
        console.error("Error fetching details:", error);
        Alert.alert("Error", "Could not load quiz details.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const handleStartQuiz = () => {
    if (questionCount === 0) {
      Alert.alert("Oops", "This quiz has no questions yet!");
      return;
    }

    // 3. Pass the ID to the Play Screen
    router.push({
      pathname: '/quiz/play',
      params: { quizId: id, quizName: name }
    });
  };

  return (
    <View style={styles.container}>
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>{name} Quiz</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Hero Section */}
        <View style={styles.hero}>
          <View style={styles.iconCircle}>
            <Ionicons name="book" size={60} color="#6C63FF" />
          </View>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.subtitle}>Test your knowledge in {name}!</Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Ionicons name="help-circle" size={24} color="#6C63FF" />
            
            {loading ? (
              <ActivityIndicator size="small" color="#6C63FF" style={{marginTop: 5}} />
            ) : (
              <Text style={styles.statValue}>{questionCount}</Text>
            )}
            
            <Text style={styles.statLabel}>Questions</Text>
          </View>
          
          <View style={styles.statItem}>
            <Ionicons name="infinite" size={24} color="#6C63FF" />
            <Text style={styles.statValue}>No Limit</Text>
            <Text style={styles.statLabel}>Timer</Text>
          </View>
          
          <View style={styles.statItem}>
            <Ionicons name="star" size={24} color="#6C63FF" />
            <Text style={styles.statValue}>+10</Text>
            <Text style={styles.statLabel}>Points/Q</Text>
          </View>
        </View>

        {/* Rules */}
        <View style={styles.rulesContainer}>
          <Text style={styles.sectionHeader}>Instructions</Text>
          
          <View style={styles.ruleRow}>
            <View style={styles.bullet} />
            <Text style={styles.ruleText}>Answer all questions to win points.</Text>
          </View>
          <View style={styles.ruleRow}>
            <View style={styles.bullet} />
            <Text style={styles.ruleText}>Correct answers give you +10 points.</Text>
          </View>
          <View style={styles.ruleRow}>
            <View style={styles.bullet} />
            <Text style={styles.ruleText}>Wrong answers do not deduct points.</Text>
          </View>
          <View style={styles.ruleRow}>
            <View style={styles.bullet} />
            <Text style={styles.ruleText}>Take your time, there is no timer.</Text>
          </View>
        </View>
      </ScrollView>

      {/* Start Button */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.startBtn, loading && { opacity: 0.7 }]}
          onPress={handleStartQuiz}
          disabled={loading}
        >
          {loading ? (
             <ActivityIndicator color="white" />
          ) : (
             <Text style={styles.startBtnText}>Start Quiz</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingTop: 50, 
    paddingHorizontal: 20, 
    paddingBottom: 10 
  },
  backBtn: { 
    width: 40, 
    height: 40, 
    borderRadius: 20, 
    backgroundColor: '#F3F4F6', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', maxWidth: '70%' },
  scrollContent: { paddingBottom: 100 },
  hero: { alignItems: 'center', marginTop: 30, marginBottom: 30 },
  iconCircle: { 
    width: 100, 
    height: 100, 
    backgroundColor: '#E0E7FF', 
    borderRadius: 50, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  title: { fontSize: 28, fontWeight: 'bold', color: '#1F2937', marginBottom: 8, textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#9CA3AF' },
  statsContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginHorizontal: 20, 
    backgroundColor: '#F9FAFB', 
    borderRadius: 16, 
    padding: 20,
    marginBottom: 30
  },
  statItem: { alignItems: 'center', flex: 1 },
  statValue: { fontSize: 18, fontWeight: 'bold', color: '#1F2937', marginTop: 5 },
  statLabel: { fontSize: 12, color: '#9CA3AF' },
  rulesContainer: { paddingHorizontal: 20 },
  sectionHeader: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, color: '#1F2937' },
  ruleRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 15 },
  bullet: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#6C63FF', marginTop: 6, marginRight: 12 },
  ruleText: { fontSize: 16, color: '#4B5563', lineHeight: 22, flex: 1 },
  footer: { 
    position: 'absolute', 
    bottom: 0, 
    left: 0, 
    right: 0, 
    padding: 20, 
    backgroundColor: 'white', 
    borderTopWidth: 1, 
    borderColor: '#F3F4F6' 
  },
  startBtn: { 
    backgroundColor: '#6C63FF', 
    height: 56, 
    borderRadius: 16, 
    justifyContent: 'center', 
    alignItems: 'center',
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5
  },
  startBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});