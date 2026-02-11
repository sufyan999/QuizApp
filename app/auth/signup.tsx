import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../../firebaseConfig";

export default function Signup() {
    const router = useRouter();

    // Form State
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState(''); // <--- NEW STATE
    const [password, setPassword] = useState('');
    
    // UI State
    const [loading, setLoading] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);
    
    const [errors, setErrors] = useState<{ name?: string, email?: string, phone?: string, password?: string, general?: string }>({});

    async function submitHandler() {
        setErrors({});
        let currentErrors = {};
        let isValid = true;

        // --- Client-Side Validation ---
        if (!name.trim()) {
            currentErrors = { ...currentErrors, name: "Name is required" };
            isValid = false;
        }

        if (!email.trim()) {
            currentErrors = { ...currentErrors, email: "Email is required" };
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            currentErrors = { ...currentErrors, email: "Please enter a valid email" };
            isValid = false;
        }

        // NEW: Phone Validation
        if (!phone.trim()) {
            currentErrors = { ...currentErrors, phone: "Phone number is required" };
            isValid = false;
        }

        if (!password) {
            currentErrors = { ...currentErrors, password: "Password is required" };
            isValid = false;
        } else if (password.length < 6) {
            currentErrors = { ...currentErrors, password: "Password must be at least 6 characters" };
            isValid = false;
        }

        if (!isValid) {
            setErrors(currentErrors);
            return;
        }

        setLoading(true);

        try {
            // 1. Firebase Authentication
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            await updateProfile(user, { displayName: name });

            // 2. Save Data (Including Phone) to Firestore
            await setDoc(doc(db, "users", user.uid), {
                username: name,
                email: email,
                phone: phone, // <--- SAVING PHONE NUMBER
                createdAt: new Date(),
                stats: { points: 0, gamesPlayed: 0, wins: 0 }
            });

            // 3. Success
            setModalVisible(true);
            setTimeout(() => {
                setModalVisible(false);
                router.replace("/auth/onboarding");
            }, 2000);

        } catch (error: any) {
            let newErrors = {};
            if (error.code === 'auth/email-already-in-use') {
                newErrors = { email: "This email is already in use." };
            } else if (error.code === 'auth/invalid-email') {
                newErrors = { email: "Invalid email format." };
            } else if (error.code === 'auth/weak-password') {
                newErrors = { password: "Password is too weak." };
            } else {
                newErrors = { general: error.message }; 
            }
            setErrors(newErrors);
        } finally {
            setLoading(false);
        }
    }

    return (
        <KeyboardAvoidingView 
            behavior={Platform.OS === "ios" ? "padding" : "height"}
            style={{ flex: 1 }}
        >
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                
                <Modal animationType="slide" visible={modalVisible} transparent={true} onRequestClose={() => setModalVisible(false)}>
                    <View style={styles.centeredView}>
                        <View style={styles.modalView}>
                            <Ionicons name="checkmark-circle" size={50} color="green" />
                            <Text style={styles.modalText}>Account Created Successfully!</Text>
                        </View>
                    </View>
                </Modal>

                <Ionicons name="person-add" size={80} color="#FFD700" style={{ marginBottom: 20 }} />
                <Text style={styles.headerText}>Create Account</Text>

                {errors.general && (
                    <View style={styles.errorBanner}>
                        <Text style={styles.errorBannerText}>{errors.general}</Text>
                    </View>
                )}

                <View style={styles.formContainer}>
                    
                    {/* NAME */}
                    <View style={styles.inputWrapper}>
                        <TextInput 
                            style={[styles.inputFields, errors.name && styles.inputError]} 
                            placeholder="Full Name" 
                            placeholderTextColor="#888"
                            onChangeText={(text) => { setName(text); setErrors({...errors, name: undefined}); }} 
                            value={name} 
                        />
                        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
                    </View>

                    {/* PHONE NUMBER (NEW) */}
                    <View style={styles.inputWrapper}>
                        <TextInput 
                            style={[styles.inputFields, errors.phone && styles.inputError]} 
                            placeholder="Phone Number" 
                            placeholderTextColor="#888"
                            onChangeText={(text) => { setPhone(text); setErrors({...errors, phone: undefined}); }} 
                            value={phone} 
                            keyboardType="phone-pad"
                        />
                        {errors.phone && <Text style={styles.errorText}>{errors.phone}</Text>}
                    </View>

                    {/* EMAIL */}
                    <View style={styles.inputWrapper}>
                        <TextInput 
                            style={[styles.inputFields, errors.email && styles.inputError]} 
                            placeholder="Email Address" 
                            placeholderTextColor="#888" 
                            onChangeText={(text) => { setEmail(text); setErrors({...errors, email: undefined}); }} 
                            value={email} 
                            keyboardType="email-address" 
                            autoCapitalize="none"
                        />
                        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
                    </View>

                    {/* PASSWORD */}
                    <View style={styles.inputWrapper}>
                        <TextInput 
                            style={[styles.inputFields, errors.password && styles.inputError]} 
                            placeholder="Password (Min 6 chars)" 
                            placeholderTextColor="#888" 
                            onChangeText={(text) => { setPassword(text); setErrors({...errors, password: undefined}); }} 
                            value={password} 
                            secureTextEntry 
                        />
                        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}
                    </View>

                </View>

                <TouchableOpacity 
                    style={[styles.primaryButton, loading && { opacity: 0.7 }]} 
                    onPress={submitHandler} 
                    disabled={loading}
                >
                    {loading ? (
                        <ActivityIndicator color="white" />
                    ) : (
                        <Text style={styles.buttonText}>Sign Up</Text>
                    )}
                </TouchableOpacity>
                
                <TouchableOpacity onPress={() => router.replace('/auth/login')} style={{marginTop: 20}}>
                    <Text style={{color: '#888'}}>Already have an account? <Text style={{color: '#FFD700', fontWeight: 'bold'}}>Login</Text></Text>
                </TouchableOpacity>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: '#121212', padding: 20, justifyContent: 'center', alignItems: 'center' },
    headerText: { fontSize: 28, fontWeight: 'bold', color: 'white', marginBottom: 20 },
    formContainer: { width: '100%', marginBottom: 20, maxWidth: 400 },
    inputWrapper: { marginBottom: 15 },
    inputFields: { backgroundColor: '#1E1E1E', color: 'white', padding: 15, borderRadius: 10, fontSize: 16, borderWidth: 1, borderColor: '#333' },
    inputError: { borderColor: '#FF4444' },
    errorText: { color: '#FF4444', fontSize: 12, marginTop: 5, marginLeft: 5, fontWeight: 'bold' },
    errorBanner: { backgroundColor: '#FF4444', padding: 10, borderRadius: 8, marginBottom: 20, width: '100%', alignItems: 'center' },
    errorBannerText: { color: 'white', fontWeight: 'bold' },
    primaryButton: { backgroundColor: '#4c669f', padding: 15, borderRadius: 10, alignItems: 'center', width: '100%', maxWidth: 400 },
    buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
    centeredView: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: 'rgba(0,0,0,0.5)' },
    modalView: { margin: 20, backgroundColor: "white", borderRadius: 20, padding: 35, alignItems: "center", elevation: 5 },
    modalText: { marginTop: 10, fontSize: 18, fontWeight: 'bold', textAlign: 'center' }
});