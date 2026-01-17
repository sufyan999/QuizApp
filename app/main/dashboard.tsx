import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

// --- Mock Data ---
const CATEGORIES = [
  { id: '1', name: 'Science', icon: 'flask-outline', color: '#E0E7FF', iconColor: '#6C63FF' },
  { id: '2', name: 'History', icon: 'book-outline', color: '#FCE7F3', iconColor: '#DB2777' },
  { id: '3', name: 'Sports', icon: 'basketball-outline', color: '#DCFCE7', iconColor: '#16A34A' },
  { id: '4', name: 'Tech', icon: 'hardware-chip-outline', color: '#FEF3C7', iconColor: '#D97706' },
  { id: '5', name: 'Math', icon: 'calculator-outline', color: '#E0F2FE', iconColor: '#0284C7' },
  { id: '6', name: 'Art', icon: 'color-palette-outline', color: '#F3E8FF', iconColor: '#9333EA' },
];

export default function DashboardScreen() {


  const renderHeader = () => (
    <View style={styles.navBar}>
      

      <View>
        <Text style={styles.greeting}>Hi, Quizzer! 👋</Text>
        <Text style={styles.subGreeting}>Let's play & win.</Text>
      </View>

   
      <View style={styles.navIcons}>
        
        {/* Settings Button */}
        <TouchableOpacity 
          style={styles.iconBtn} 
          onPress={() => router.push('/main/settings')}
        >
          <Ionicons name="settings-outline" size={24} color="#1F2937" />
        </TouchableOpacity>

        {/* Profile Button (Icon Only) */}
        <TouchableOpacity 
          style={styles.iconBtn}
          onPress={() => router.push('/main/profile')}
        >
          <Ionicons name="person-outline" size={24} color="#1F2937" />
        </TouchableOpacity>
      </View>
    </View>
  );

  // 2. Category Card Component
  const renderCategory = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={[styles.card, { backgroundColor: item.color }]}
      onPress={() => {
        router.push({
            pathname: '/quiz/category',
            params: { id: item.id, name: item.name }
        });
      }}
    >
      <View style={styles.iconContainer}>
        <Ionicons name={item.icon} size={32} color={item.iconColor} />
      </View>
      <Text style={[styles.cardTitle, { color: item.iconColor }]}>{item.name}</Text>
      <Text style={styles.cardSubtitle}>20 Questions</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {renderHeader()}
      
      <FlatList
        ListHeaderComponent={
          <>
            <Text style={styles.sectionTitle}>Explore Categories</Text>
          </>
        }
        data={CATEGORIES}
        renderItem={renderCategory}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', paddingHorizontal: 20, paddingTop: 60 },
  
  // --- Header Styles ---
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },
  greeting: { fontSize: 24, fontWeight: 'bold', color: '#1F2937' },
  subGreeting: { fontSize: 14, color: '#9CA3AF', marginTop: 2 },
  
  navIcons: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  
  iconBtn: {
    width: 45,
    height: 45,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
  },

  // --- Grid Styles ---
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1F2937', marginBottom: 15 },
  row: { justifyContent: 'space-between' },
  card: {
    width: '48%',
    height: 150,
    borderRadius: 24,
    padding: 16,
    marginBottom: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: { 
    width: 50, 
    height: 50, 
    borderRadius: 25, 
    backgroundColor: 'rgba(255,255,255,0.7)', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 12 
  },
  cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 4 },
  cardSubtitle: { fontSize: 12, color: '#6B7280', opacity: 0.8 },
});