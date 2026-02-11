import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { auth, db } from '../../firebaseConfig';

export default function HistoryScreen() {
  const router = useRouter();
  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        // Fetch from: users -> {uid} -> history (subcollection)
        const historyRef = collection(db, 'users', user.uid, 'history');
        const q = query(historyRef, orderBy('date', 'desc')); // Newest first
        
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setHistory(data);
      } catch (error) {
        console.error("Error fetching history:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.quizTitle}>{item.quizName || "Unknown Quiz"}</Text>
        <Text style={styles.date}>
          {item.date?.toDate ? new Date(item.date.toDate()).toLocaleDateString() : "Just now"}
        </Text>
      </View>
      <View style={styles.cardStats}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Score</Text>
          <Text style={styles.statValue}>{item.score}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Total</Text>
          <Text style={styles.statValue}>{item.total}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {item.score === item.total ? "Perfect!" : "Completed"}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Quiz History</Text>
        <View style={{ width: 40 }} />
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#6C63FF" style={{ marginTop: 50 }} />
      ) : history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Ionicons name="game-controller-outline" size={60} color="#E5E7EB" />
          <Text style={styles.emptyText}>No quizzes played yet.</Text>
        </View>
      ) : (
        <FlatList
          data={history}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 20 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 50, paddingHorizontal: 20, paddingBottom: 20, backgroundColor: 'white' },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1F2937' },
  backBtn: { padding: 8, backgroundColor: '#F3F4F6', borderRadius: 12 },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { marginTop: 10, color: '#9CA3AF', fontSize: 16 },
  card: { backgroundColor: 'white', padding: 15, borderRadius: 16, marginBottom: 15, elevation: 2, shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 2 } },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  quizTitle: { fontSize: 16, fontWeight: 'bold', color: '#1F2937' },
  date: { fontSize: 12, color: '#9CA3AF' },
  cardStats: { flexDirection: 'row', alignItems: 'center' },
  stat: { marginRight: 20 },
  statLabel: { fontSize: 12, color: '#9CA3AF' },
  statValue: { fontSize: 16, fontWeight: 'bold', color: '#6C63FF' },
  badge: { marginLeft: 'auto', backgroundColor: '#E0E7FF', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  badgeText: { color: '#6C63FF', fontSize: 12, fontWeight: 'bold' },
});