import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  KeyboardAvoidingView, Platform, ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function ProfileScreen() {
  // State variables
  const [name, setName] = useState('Sufyan');
  const [email, setEmail] = useState('example@gamil.com');
  const [phone, setPhone] = useState('0215213542');
  const [bio, setBio] = useState('I love solving puzzles and winning quizzes!');
  
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = () => {
    setIsEditing(false);
    // Logic to save data would go here
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* --- Header --- */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#1F2937" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Profile</Text>
          <TouchableOpacity 
            style={styles.editIconBtn} 
            onPress={() => setIsEditing(!isEditing)}
          >
            <Ionicons 
              name={isEditing ? "close" : "create-outline"} 
              size={24} 
              color="#6C63FF" 
            />
          </TouchableOpacity>
        </View>

        {/* --- Avatar Section --- */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={60} color="white" />
            {isEditing && (
              <TouchableOpacity style={styles.cameraBadge}>
                <Ionicons name="camera" size={16} color="white" />
              </TouchableOpacity>
            )}
          </View>
          <Text style={styles.rankText}>Rank: Beginner</Text>
        </View>

        {/* --- Form Fields --- */}
        <View style={styles.formSection}>
          
          {/* Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            {isEditing ? (
              <TextInput 
                style={styles.input} 
                value={name} 
                onChangeText={setName} 
              />
            ) : (
              <Text style={styles.valueText}>{name}</Text>
            )}
          </View>

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            {isEditing ? (
              <TextInput 
                style={styles.input} 
                value={email} 
                onChangeText={setEmail} 
                keyboardType="email-address"
              />
            ) : (
              <Text style={styles.valueText}>{email}</Text>
            )}
          </View>

          {/* Phone Number */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number</Text>
            {isEditing ? (
              <TextInput 
                style={styles.input} 
                value={phone} 
                onChangeText={setPhone} 
                keyboardType="phone-pad"
              />
            ) : (
              <Text style={styles.valueText}>{phone}</Text>
            )}
          </View>

          {/* Bio */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Bio</Text>
            {isEditing ? (
              <TextInput 
                style={[styles.input, styles.textArea]} 
                value={bio} 
                onChangeText={setBio} 
                multiline
              />
            ) : (
              <Text style={styles.valueText}>{bio}</Text>
            )}
          </View>
        </View>

        {/* --- Footer Actions --- */}
        {isEditing ? (
          <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
            <Text style={styles.saveBtnText}>Save Changes</Text>
          </TouchableOpacity>
        ) : (
          <View>
            {/* Stats Row */}
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>12</Text>
                <Text style={styles.statLabel}>Quizzes</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>850</Text>
                <Text style={styles.statLabel}>Points</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>5</Text>
                <Text style={styles.statLabel}>Wins</Text>
              </View>
            </View>

            {/* NEW: History Button */}
            <TouchableOpacity 
              style={styles.historyBtn} 
              onPress={() => router.push('/main/history')}
            >
              <Ionicons name="time-outline" size={20} color="white" style={{ marginRight: 10 }} />
              <Text style={styles.historyBtnText}>View History</Text>
            </TouchableOpacity>
          </View>
        )}

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  scrollContent: { padding: 20, paddingTop: 50 },

  // Header
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1F2937' },
  backBtn: { padding: 8, backgroundColor: 'white', borderRadius: 12 },
  editIconBtn: { padding: 8, backgroundColor: '#F3E8FF', borderRadius: 12 },

  // Avatar
  avatarContainer: { alignItems: 'center', marginBottom: 30 },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#6C63FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 4,
    borderColor: 'white',
    elevation: 5,
    position: 'relative',
  },
  cameraBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#1F2937',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  rankText: { fontSize: 16, fontWeight: '600', color: '#6C63FF', backgroundColor: '#E0E7FF', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20 },

  // Form
  formSection: { marginBottom: 30 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, color: '#9CA3AF', marginBottom: 8, fontWeight: '500' },
  valueText: { fontSize: 18, color: '#1F2937', fontWeight: 'bold', paddingVertical: 5 },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: '#1F2937',
  },
  textArea: { height: 100, textAlignVertical: 'top' },

  // Buttons & Stats
  saveBtn: {
    backgroundColor: '#6C63FF',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 3,
  },
  saveBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },

  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  statBox: { 
    width: '30%', 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 16, 
    alignItems: 'center', 
    elevation: 2 
  },
  statNumber: { fontSize: 22, fontWeight: 'bold', color: '#1F2937' },
  statLabel: { fontSize: 12, color: '#9CA3AF' },

  // NEW: History Button Styles
  historyBtn: {
    flexDirection: 'row',
    backgroundColor: '#1F2937', // Dark Grey
    marginTop: 25,
    padding: 18,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  historyBtnText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});