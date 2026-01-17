import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen() {
  const [isDark, setIsDark] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.container}>
      
      {/* --- Header --- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#1F2937" />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 40 }} /> {/* Spacer to center title */}
      </View>

      {/* --- Settings Options --- */}
      <View style={styles.section}>
        
        {/* 1. Dark Mode Toggle */}
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <View style={[styles.iconBox, { backgroundColor: '#E0E7FF' }]}>
              <Ionicons name="moon" size={20} color="#6C63FF" />
            </View>
            <Text style={styles.label}>Dark Mode</Text>
          </View>
          <Switch 
            value={isDark} 
            onValueChange={setIsDark}
            trackColor={{ false: '#E5E7EB', true: '#6C63FF' }}
            thumbColor={'white'}
          />
        </View>

        {/* 2. Notifications Toggle */}
        <View style={styles.row}>
          <View style={styles.rowLeft}>
            <View style={[styles.iconBox, { backgroundColor: '#FCE7F3' }]}>
              <Ionicons name="notifications" size={20} color="#DB2777" />
            </View>
            <Text style={styles.label}>Notifications</Text>
          </View>
          <Switch 
            value={notifications} 
            onValueChange={setNotifications}
            trackColor={{ false: '#E5E7EB', true: '#6C63FF' }}
            thumbColor={'white'}
          />
        </View>

        {/* 3. About Us Link (New) */}
        <TouchableOpacity 
          style={styles.row} 
          onPress={() => router.push('/main/aboutus')}
        >
          <View style={styles.rowLeft}>
            <View style={[styles.iconBox, { backgroundColor: '#E0F2FE' }]}>
              <Ionicons name="information-circle" size={20} color="#0284C7" />
            </View>
            <Text style={styles.label}>About Us</Text>
          </View>
          <Ionicons name="chevron-forward" size={20} color="#9CA3AF" />
        </TouchableOpacity>

        {/* 4. Log Out Button */}
        <TouchableOpacity 
          style={[styles.row, { borderBottomWidth: 0 }]} 
          onPress={() => router.replace('../auth/login')}
        >
          <View style={styles.rowLeft}>
            <View style={[styles.iconBox, { backgroundColor: '#FEE2E2' }]}>
              <Ionicons name="log-out" size={20} color="#EF4444" />
            </View>
            <Text style={[styles.label, { color: '#EF4444' }]}>Log Out</Text>
          </View>
        </TouchableOpacity>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB', paddingTop: 50, paddingHorizontal: 20 },
  
  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  backBtn: { padding: 8, backgroundColor: 'white', borderRadius: 12 },
  title: { fontSize: 20, fontWeight: 'bold', color: '#1F2937' },

  // List Container
  section: { backgroundColor: 'white', borderRadius: 20, paddingHorizontal: 20, paddingVertical: 10 },
  
  // Row Items
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 15, 
    borderBottomWidth: 1, 
    borderColor: '#F3F4F6' 
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  
  // Icons
  iconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  label: { fontSize: 16, fontWeight: '500', color: '#374151' },
});