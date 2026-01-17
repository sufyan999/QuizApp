import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// --- Mock History Data ---
const HISTORY_DATA = [
  { id: '1', category: 'Science', score: 80, total: 100, date: '15 Jan, 2026', passed: true },
  { id: '2', category: 'History', score: 40, total: 100, date: '14 Jan, 2026', passed: false },
  { id: '3', category: 'Sports', score: 100, total: 100, date: '12 Jan, 2026', passed: true },
  { id: '4', category: 'Tech', score: 60, total: 100, date: '10 Jan, 2026', passed: true },
  { id: '5', category: 'Math', score: 20, total: 100, date: '09 Jan, 2026', passed: false },
];

export default function HistoryScreen() {

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      {/* Icon & Details */}
      <View style={styles.cardLeft}>
        <View style={[styles.iconBox, { backgroundColor: item.passed ? '#DCFCE7' : '#FEE2E2' }]}>
          <Ionicons 
            name={item.passed ? "trophy" : "alert-circle"} 
            size={24} 
            color={item.passed ? "#16A34A" : "#EF4444"} 
          />
        </View>
        <View>
          <Text style={styles.categoryText}>{item.category}</Text>
          <Text style={styles.dateText}>{item.date}</Text>
        </View>
      </View>

      {/* Score Badge */}
      <View style={styles.scoreBadge}>
        <Text style={[styles.scoreText, { color: item.passed ? "#16A34A" : "#EF4444" }]}>
          {item.score}
          <Text style={styles.totalText}>/{item.total}</Text>
        </Text>
        <Text style={[styles.statusText, { color: item.passed ? "#16A34A" : "#EF4444" }]}>
          {item.passed ? "Passed" : "Failed"}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Quiz History</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* List */}
      <FlatList
        data={HISTORY_DATA}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No quiz attempts yet.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  
  // Header
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingTop: 50, 
    paddingHorizontal: 20, 
    paddingBottom: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderColor: '#F3F4F6'
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1F2937' },
  backBtn: { padding: 8, backgroundColor: '#F3F4F6', borderRadius: 12 },

  // List
  listContent: { padding: 20 },
  emptyText: { textAlign: 'center', marginTop: 50, color: '#9CA3AF', fontSize: 16 },

  // Card
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 16,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
  },
  cardLeft: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  iconBox: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center' },
  categoryText: { fontSize: 16, fontWeight: 'bold', color: '#1F2937' },
  dateText: { fontSize: 12, color: '#9CA3AF', marginTop: 2 },

  // Score Right Side
  scoreBadge: { alignItems: 'flex-end' },
  scoreText: { fontSize: 18, fontWeight: 'bold' },
  totalText: { fontSize: 12, color: '#9CA3AF', fontWeight: 'normal' },
  statusText: { fontSize: 12, fontWeight: '600', marginTop: 2 },
});