import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView, Platform, ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

// 1. Updated Imports
import {
  EmailAuthProvider,
  reauthenticateWithCredential,
  updatePassword
} from "firebase/auth";
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db } from '../../firebaseConfig';

export default function ProfileScreen() {
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState<any>(null);
  
  // Profile Fields
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [phone, setPhone] = useState('');
  
  // Password Management Fields
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  
  const [isEditing, setIsEditing] = useState(false);

  // Load User Data
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setUserData(data);
          setName(data.username || '');
          setBio(data.bio || 'I love solving puzzles!');
          setPhone(data.phone || '');
        }
      } catch (error) {
        console.error("Error loading profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // --- SAVE HANDLER (Profile + Password) ---
  const handleSave = async () => {
    const user = auth.currentUser;
    if (!user || !user.email) return;

    try {
      setLoading(true);

      // 1. Handle Password Change (if user typed something)
      if (newPassword.trim() !== '') {
        if (currentPassword.trim() === '') {
          Alert.alert("Security Check", "Please enter your current password to set a new one.");
          setLoading(false);
          return;
        }

        if (newPassword.length < 6) {
          Alert.alert("Weak Password", "New password must be at least 6 characters.");
          setLoading(false);
          return;
        }

        // Re-authenticate User
        const credential = EmailAuthProvider.credential(user.email, currentPassword);
        await reauthenticateWithCredential(user, credential);
        
        // Update Password
        await updatePassword(user, newPassword);
        console.log("Password updated successfully");
      }

      // 2. Update Profile Data in Firestore
      await updateDoc(doc(db, "users", user.uid), {
        username: name,
        bio: bio,
        phone: phone
      });

      // 3. Reset UI
      setIsEditing(false);
      setCurrentPassword('');
      setNewPassword('');
      Alert.alert("Success", "Profile updated successfully!");

    } catch (error: any) {
      console.error(error);
      if (error.code === 'auth/invalid-credential' || error.code === 'auth/wrong-password') {
        Alert.alert("Error", "Incorrect current password.");
      } else {
        Alert.alert("Error", error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading && !isEditing) {
    // Only show full loader on initial load, not during save (we handle that with button text)
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6C63FF" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#1F2937" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>My Profile</Text>
          <TouchableOpacity 
            style={styles.editIconBtn} 
            onPress={() => {
              setIsEditing(!isEditing);
              // Clear passwords when toggling
              setCurrentPassword('');
              setNewPassword('');
            }}
          >
            <Ionicons 
              name={isEditing ? "close" : "create-outline"} 
              size={24} 
              color="#6C63FF" 
            />
          </TouchableOpacity>
        </View>

        {/* Avatar */}
        <View style={styles.avatarContainer}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={60} color="white" />
          </View>
          <Text style={styles.rankText}>
            Rank: {(userData?.stats?.points || 0) > 1000 ? "Expert" : "Beginner"}
          </Text>
        </View>

        {/* Form Fields */}
        <View style={styles.formSection}>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            {isEditing ? (
              <TextInput style={styles.input} value={name} onChangeText={setName} />
            ) : (
              <Text style={styles.valueText}>{name}</Text>
            )}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <View style={styles.readOnlyInput}>
                 <Text style={[styles.valueText, { color: '#6B7280' }]}>{userData?.email}</Text>
                 <Ionicons name="lock-closed" size={16} color="#9CA3AF" />
            </View>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Phone Number</Text>
            {isEditing ? (
              <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="Add phone number" />
            ) : (
              <Text style={styles.valueText}>{phone || "No phone added"}</Text>
            )}
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Bio</Text>
            {isEditing ? (
              <TextInput style={[styles.input, styles.textArea]} value={bio} onChangeText={setBio} multiline />
            ) : (
              <Text style={styles.valueText}>{bio}</Text>
            )}
          </View>

          {/* --- CHANGE PASSWORD SECTION (Only Visible in Edit Mode) --- */}
          {isEditing && (
            <View style={styles.passwordSection}>
              <Text style={styles.sectionHeader}>Change Password</Text>
              <Text style={styles.helperText}>Leave blank to keep current password</Text>
              
              <TextInput 
                style={styles.input} 
                placeholder="New Password (Min 6 chars)" 
                secureTextEntry 
                value={newPassword}
                onChangeText={setNewPassword}
              />
              
              {/* Only ask for Current Password if New Password is typed */}
              {newPassword.length > 0 && (
                <TextInput 
                  style={[styles.input, { marginTop: 15, borderColor: '#6C63FF' }]} 
                  placeholder="Enter Current Password to Confirm" 
                  secureTextEntry 
                  value={currentPassword}
                  onChangeText={setCurrentPassword}
                />
              )}
            </View>
          )}

        </View>

        {/* Footer Actions */}
        {isEditing ? (
          <TouchableOpacity 
            style={[styles.saveBtn, loading && { opacity: 0.7 }]} 
            onPress={handleSave}
            disabled={loading}
          >
            {loading ? (
               <ActivityIndicator color="white" />
            ) : (
               <Text style={styles.saveBtnText}>Save Changes</Text>
            )}
          </TouchableOpacity>
        ) : (
          <View>
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{userData?.stats?.gamesPlayed || 0}</Text>
                <Text style={styles.statLabel}>Quizzes</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{userData?.stats?.points || 0}</Text>
                <Text style={styles.statLabel}>Points</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statNumber}>{userData?.stats?.wins || 0}</Text>
                <Text style={styles.statLabel}>Wins</Text>
              </View>
            </View>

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
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  scrollContent: { padding: 20, paddingTop: 50, paddingBottom: 50 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#1F2937' },
  backBtn: { padding: 8, backgroundColor: 'white', borderRadius: 12 },
  editIconBtn: { padding: 8, backgroundColor: '#F3E8FF', borderRadius: 12 },
  avatarContainer: { alignItems: 'center', marginBottom: 30 },
  avatarCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#6C63FF', justifyContent: 'center', alignItems: 'center', marginBottom: 15, borderWidth: 4, borderColor: 'white', elevation: 5 },
  rankText: { fontSize: 16, fontWeight: '600', color: '#6C63FF', backgroundColor: '#E0E7FF', paddingHorizontal: 15, paddingVertical: 5, borderRadius: 20 },
  
  formSection: { marginBottom: 30 },
  inputGroup: { marginBottom: 20 },
  label: { fontSize: 14, color: '#9CA3AF', marginBottom: 8, fontWeight: '500' },
  valueText: { fontSize: 18, color: '#1F2937', fontWeight: 'bold', paddingVertical: 5 },
  input: { backgroundColor: 'white', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12, padding: 15, fontSize: 16, color: '#1F2937' },
  readOnlyInput: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F3F4F6', padding: 15, borderRadius: 12 },
  textArea: { height: 100, textAlignVertical: 'top' },

  // Password Section Styles
  passwordSection: { marginTop: 20, padding: 15, backgroundColor: '#F3F4F6', borderRadius: 16 },
  sectionHeader: { fontSize: 16, fontWeight: 'bold', color: '#1F2937', marginBottom: 5 },
  helperText: { fontSize: 12, color: '#6B7280', marginBottom: 15 },

  saveBtn: { backgroundColor: '#6C63FF', padding: 18, borderRadius: 16, alignItems: 'center', elevation: 3 },
  saveBtnText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  statBox: { width: '30%', backgroundColor: 'white', padding: 15, borderRadius: 16, alignItems: 'center', elevation: 2 },
  statNumber: { fontSize: 22, fontWeight: 'bold', color: '#1F2937' },
  statLabel: { fontSize: 12, color: '#9CA3AF' },
  
  historyBtn: { flexDirection: 'row', backgroundColor: '#1F2937', marginTop: 25, padding: 18, borderRadius: 16, justifyContent: 'center', alignItems: 'center', elevation: 3 },
  historyBtnText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});