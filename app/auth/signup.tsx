import { useState } from "react";
import { Text, View, StyleSheet, TextInput, TouchableOpacity, ScrollView, Modal, Button } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from '@expo/vector-icons'; 

export default function Signup() {
    const router = useRouter();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const [modalVisible, setModalVisible] = useState(false);

    function submitHandler() {
        console.log("Registered:", name, email, password);
        // After signup, go to login
        router.replace("/auth/login");
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            
            {/* Success Modal */}
            <Modal animationType="slide" visible={modalVisible} transparent={true} onRequestClose={() => setModalVisible(false)}>
                <View style={styles.centeredView}>
                    <View style={styles.modalView}>
                        <Text style={styles.modalText}>User Registered Successfully</Text>
                        <Button title="Close" onPress={() => setModalVisible(false)} />
                    </View>
                </View>
            </Modal>

            <Ionicons name="person-add" size={80} color="#FFD700" style={{ alignSelf: 'center', marginBottom: 20 }} />

            <Text style={styles.headerText}>Create Account</Text>

            <View style={styles.formContainer}>
                {/* Name */}
                <TextInput 
                    style={styles.inputFields} 
                    onChangeText={setName} 
                    value={name}
                    placeholder="Full Name" 
                    placeholderTextColor="#888"
                />

                {/* Email */}
                <TextInput 
                    style={styles.inputFields} 
                    onChangeText={setEmail} 
                    value={email}
                    placeholder="Email Address" 
                    placeholderTextColor="#888" 
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                {/* Password */}
                <TextInput 
                    style={styles.inputFields} 
                    onChangeText={setPassword} 
                    value={password}
                    placeholder="Password" 
                    placeholderTextColor="#888"
                    secureTextEntry={true} 
                />
            </View>

            <View style={styles.buttonsContainer}>
                <TouchableOpacity style={styles.primaryButton} onPress={submitHandler}>
                    <Text style={styles.buttonText}>Sign Up</Text>
                </TouchableOpacity>
            </View>
            
            <TouchableOpacity onPress={() => router.replace('/auth/login')} style={{marginTop: 20}}>
                <Text style={{color: '#888'}}>Already have an account? <Text style={{color: '#FFD700', fontWeight: 'bold'}}>Login</Text></Text>
            </TouchableOpacity>

        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flexGrow: 1, backgroundColor: '#121212', padding: 20, justifyContent: 'center', alignItems: 'center' },
    headerText: { fontSize: 28, fontWeight: 'bold', color: 'white', marginBottom: 20 },
    formContainer: { width: '100%', marginBottom: 20 },
    inputFields: { backgroundColor: '#1E1E1E', color: 'white', padding: 15, borderRadius: 10, marginBottom: 15, fontSize: 16 },
    buttonsContainer: { width: '100%' }, // Removed flex row so button takes full width
    primaryButton: { backgroundColor: '#4c669f', padding: 15, borderRadius: 10, alignItems: 'center', width: '100%' },
    buttonText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
    
    centeredView: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: 'rgba(0,0,0,0.5)' },
    modalView: { margin: 20, backgroundColor: "white", borderRadius: 20, padding: 35, alignItems: "center", shadowColor: "#000", elevation: 5 },
    modalText: { marginBottom: 15, textAlign: "center", fontSize: 18 }
});