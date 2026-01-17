import { useState } from "react";
import { Text, View, StyleSheet, TextInput, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons';

export default function Login() {
    const router = useRouter();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    function submitHandler() {
        console.log("Logging in with:", email, password);
        // CHANGED: Navigate to Onboarding instead of Dashboard
        router.replace("/auth/onboarding");
    }

    function signupHandler() {
        router.push("/auth/signup");
    }

    return (
        <View style={styles.container}>
            <Ionicons name="log-in" size={80} color="#FFD700" style={{ marginBottom: 20 }} />

            <Text style={styles.headerText}>Login</Text>

            <View style={styles.formContainer}>
                <TextInput 
                    style={styles.inputFields} 
                    onChangeText={setEmail} 
                    placeholder="Enter Email" 
                    placeholderTextColor="#888"
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                <TextInput 
                    style={styles.inputFields} 
                    onChangeText={setPassword} 
                    placeholder="Enter Password" 
                    placeholderTextColor="#888" 
                    secureTextEntry={true} 
                />
            </View>

            <View style={styles.buttonsContainer}>
                <TouchableOpacity style={styles.primaryButton} onPress={submitHandler}>
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.secondaryButton} onPress={signupHandler}>
                    <Text style={styles.secondaryButtonText}>Sign Up</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#121212', padding: 20, justifyContent: 'center', alignItems: 'center' },
    headerText: { fontSize: 28, fontWeight: 'bold', color: 'white', marginBottom: 30 },
    formContainer: { width: '100%', marginBottom: 20 },
    inputFields: { backgroundColor: '#1E1E1E', color: 'white', padding: 15, borderRadius: 10, marginBottom: 15, fontSize: 16 },
    buttonsContainer: { width: '100%', gap: 15 },
    primaryButton: { backgroundColor: '#4c669f', padding: 18, borderRadius: 10, alignItems: 'center' },
    secondaryButton: { backgroundColor: '#333', padding: 18, borderRadius: 10, alignItems: 'center' },
    buttonText: { color: 'white', fontWeight: 'bold', fontSize: 18 },
    secondaryButtonText: { color: 'white', fontSize: 18 },
});