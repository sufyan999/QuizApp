import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator, BackHandler,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// 1. Import Firebase tools
import { addDoc, collection, doc, increment, serverTimestamp, updateDoc } from 'firebase/firestore';
import { auth, db } from '../../firebaseConfig';

export default function ResultScreen() {
    // Get params passed from PlayScreen
    const { score, total, quizName } = useLocalSearchParams();
    
    const [saving, setSaving] = useState(true);

    // Parse strings to numbers
    const scoreNum = Number(score);
    const totalNum = Number(total);
    const percentage = (scoreNum / totalNum) * 100;
    
    // Define a "Win" (e.g., getting more than 50% correct)
    const isWin = percentage >= 50;

    useEffect(() => {
        const saveGameData = async () => {
            try {
                const user = auth.currentUser;
                if (!user) return;

                const userRef = doc(db, "users", user.uid);
                const historyRef = collection(db, "users", user.uid, "history");

                // 2. Update Profile Stats (Atomic Increment)
                // This adds to the existing number instead of replacing it
                await updateDoc(userRef, {
                    "stats.points": increment(scoreNum),
                    "stats.gamesPlayed": increment(1),
                    "stats.wins": isWin ? increment(1) : increment(0)
                });

                // 3. Add Entry to History
                await addDoc(historyRef, {
                    quizName: quizName || "Unknown Quiz",
                    score: scoreNum,
                    total: totalNum,
                    date: serverTimestamp(), // Uses server time
                    passed: isWin
                });

                console.log("Game Saved Successfully!");

            } catch (error) {
                console.error("Error saving game:", error);
            } finally {
                setSaving(false);
            }
        };

        saveGameData();

        // Disable hardware back button to prevent going back to the quiz
        const backHandler = BackHandler.addEventListener('hardwareBackPress', () => true);
        return () => backHandler.remove();
    }, []);

    return (
        <View style={styles.container}>
            
            {/* --- Success Icon --- */}
            <View style={styles.iconContainer}>
                {isWin ? (
                    <Ionicons name="trophy" size={80} color="#FFD700" />
                ) : (
                    <Ionicons name="sad-outline" size={80} color="#6C63FF" />
                )}
            </View>

            <Text style={styles.title}>
                {isWin ? "Quiz Completed!" : "Good Try!"}
            </Text>
            
            <Text style={styles.subtitle}>
                You scored {score} out of {total}
            </Text>

            {/* --- Score Card --- */}
            <View style={styles.scoreCard}>
                <View style={styles.scoreItem}>
                    <Text style={styles.scoreLabel}>Points Earned</Text>
                    <Text style={[styles.scoreValue, { color: '#6C63FF' }]}>+{score}</Text>
                </View>
                <View style={styles.divider} />
                <View style={styles.scoreItem}>
                    <Text style={styles.scoreLabel}>Result</Text>
                    <Text style={[styles.scoreValue, { color: isWin ? '#10B981' : '#EF4444' }]}>
                        {isWin ? "Won" : "Lost"}
                    </Text>
                </View>
            </View>

            {saving && (
                <View style={styles.savingContainer}>
                    <ActivityIndicator size="small" color="#6C63FF" />
                    <Text style={styles.savingText}>Saving results...</Text>
                </View>
            )}

            {/* --- Buttons --- */}
            <View style={styles.footer}>
                <TouchableOpacity 
                    style={styles.homeBtn} 
                    onPress={() => router.replace('/main/dashboard')}
                >
                    <Text style={styles.btnText}>Back to Dashboard</Text>
                </TouchableOpacity>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F9FAFB', alignItems: 'center', justifyContent: 'center', padding: 20 },
    iconContainer: { marginBottom: 20, backgroundColor: 'white', padding: 30, borderRadius: 100, elevation: 5, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: {width:0, height:4} },
    title: { fontSize: 28, fontWeight: 'bold', color: '#1F2937', marginBottom: 10 },
    subtitle: { fontSize: 16, color: '#6B7280', marginBottom: 40 },
    
    scoreCard: { flexDirection: 'row', backgroundColor: 'white', width: '100%', borderRadius: 20, padding: 20, justifyContent: 'space-around', elevation: 2, marginBottom: 30 },
    scoreItem: { alignItems: 'center' },
    scoreLabel: { fontSize: 14, color: '#9CA3AF', marginBottom: 5 },
    scoreValue: { fontSize: 24, fontWeight: 'bold' },
    divider: { width: 1, backgroundColor: '#E5E7EB' },

    savingContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
    savingText: { marginLeft: 10, color: '#6C63FF' },

    footer: { width: '100%', position: 'absolute', bottom: 40 },
    homeBtn: { backgroundColor: '#1F2937', padding: 18, borderRadius: 16, alignItems: 'center', width: '100%' },
    btnText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});