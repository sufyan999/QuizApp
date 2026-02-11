import { Ionicons } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import React, { useState } from "react";

import {
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from "react-native";

import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";

export default function Login() {
    const router = useRouter();

    // Form State
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    // Error State
    const [errors, setErrors] = useState<{ email?: string, password?: string, general?: string }>({});

    async function submitHandler() {
        // 1. Clear previous errors
        setErrors({});
        let currentErrors = {};
        let isValid = true;

        // 2. Client-Side Validation
        if (!email.trim()) {
            currentErrors = { ...currentErrors, email: "Email is required" };
            isValid = false;
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            currentErrors = { ...currentErrors, email: "Please enter a valid email" };
            isValid = false;
        }

        if (!password) {
            currentErrors = { ...currentErrors, password: "Password is required" };
            isValid = false;
        }

        if (!isValid) {
            setErrors(currentErrors);
            return;
        }

        setLoading(true);

        try {
            // 3. Firebase Login
            await signInWithEmailAndPassword(auth, email, password);
            
            // 4. Success -> Go to Dashboard
            router.replace("/main/dashboard"); 

        } catch (error: any) {
            // 5. Map Firebase Errors
            let newErrors = {};

            console.log("Login Error Code:", error.code); // Help for debugging

            if (error.code === 'auth/invalid-email') {
                newErrors = { email: "Invalid email address." };
            } else if (error.code === 'auth/user-not-found' || error.code === 'auth/invalid-credential') {
                // Firebase v9 often groups these as 'invalid-credential'
                newErrors = { general: "Invalid email or password." };
            } else if (error.code === 'auth/wrong-password') {
                newErrors = { password: "Incorrect password." };
            } else if (error.code === 'auth/too-many-requests') {
                newErrors = { general: "Too many failed attempts. Try again later." };
            } else {
                newErrors = { general: "Login failed. Please check your connection." };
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
                
                <Ionicons name="log-in" size={80} color="#FFD700" style={{ marginBottom: 20 }} />
                <Text style={styles.headerText}>Welcome Back</Text>

                {/* General Error Banner */}
                {errors.general && (
                    <View style={styles.errorBanner}>
                        <Text style={styles.errorBannerText}>{errors.general}</Text>
                    </View>
                )}

                <View style={styles.formContainer}>
                    
                    {/* EMAIL FIELD */}
                    <View style={styles.inputWrapper}>
                        <TextInput 
                            style={[styles.inputFields, errors.email && styles.inputError]} 
                            placeholder="Email Address" 
                            placeholderTextColor="#888"
                            onChangeText={(text) => { setEmail(text); setErrors({...errors, email: undefined, general: undefined}); }} 
                            value={email}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                        {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}
                    </View>

                    {/* PASSWORD FIELD */}
                    <View style={styles.inputWrapper}>
                        <TextInput 
                            style={[styles.inputFields, errors.password && styles.inputError]} 
                            placeholder="Password" 
                            placeholderTextColor="#888" 
                            onChangeText={(text) => { setPassword(text); setErrors({...errors, password: undefined, general: undefined}); }} 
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
                        <Text style={styles.buttonText}>Login</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity onPress={() => router.push('/auth/signup')} style={{marginTop: 20}}>
                    <Text style={{color: '#888'}}>Don't have an account? <Text style={{color: '#FFD700', fontWeight: 'bold'}}>Sign Up</Text></Text>
                </TouchableOpacity>

                    
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: { 
        flexGrow: 1, 
        backgroundColor: '#121212', 
        padding: 20, 
        justifyContent: 'center', 
        alignItems: 'center' 
    },
    headerText: { 
        fontSize: 28, 
        fontWeight: 'bold', 
        color: 'white', 
        marginBottom: 30 
    },
    formContainer: { 
        width: '100%', 
        marginBottom: 20,
        maxWidth: 400 
    },
    inputWrapper: {
        marginBottom: 15, 
    },
    inputFields: { 
        backgroundColor: '#1E1E1E', 
        color: 'white', 
        padding: 15, 
        borderRadius: 10, 
        fontSize: 16,
        borderWidth: 1,
        borderColor: '#333'
    },
    inputError: {
        borderColor: '#FF4444', 
    },
    errorText: {
        color: '#FF4444',
        fontSize: 12,
        marginTop: 5,
        marginLeft: 5,
        fontWeight: 'bold'
    },
    errorBanner: {
        backgroundColor: '#FF4444',
        padding: 10,
        borderRadius: 8,
        marginBottom: 20,
        width: '100%',
        alignItems: 'center',
        maxWidth: 400
    },
    errorBannerText: {
        color: 'white',
        fontWeight: 'bold'
    },
    primaryButton: { 
        backgroundColor: '#4c669f', 
        padding: 18, 
        borderRadius: 10, 
        alignItems: 'center', 
        width: '100%',
        maxWidth: 400
    },
    buttonText: { 
        color: 'white', 
        fontWeight: 'bold', 
        fontSize: 18 
    },
});