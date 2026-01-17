import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function ResultScreen() {
  const router = useRouter();
  const { score, total } = useLocalSearchParams();

  const percentage = (Number(score) / Number(total)) * 100;
  let message = "Keep Practicing!";
  if (percentage >= 80) message = "Excellent Work! 🏆";
  else if (percentage >= 50) message = "Good Job!";

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Ionicons name="trophy" size={100} color="#FFD700" style={{ marginBottom: 20 }} />
        
        <Text style={styles.title}>Quiz Completed</Text>
        <Text style={styles.scoreText}>{score} / {total}</Text>
        <Text style={styles.message}>{message}</Text>
        
        <View style={styles.statsBox}>
          <Text style={styles.statLabel}>Accuracy</Text>
          <Text style={styles.statValue}>{percentage.toFixed(0)}%</Text>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity 
          style={styles.primaryButton} 
          onPress={() => router.replace('../main/dashboard')} // Go back to Dashboard
        >
          <Text style={styles.primaryButtonText}>Back to Dashboard</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.secondaryButton}
          onPress={() => router.replace('/quiz/category')}
        >
          <Text style={styles.secondaryButtonText}>Play Again</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20 },
  content: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 28, fontWeight: 'bold', color: 'white', marginBottom: 10 },
  scoreText: { fontSize: 60, fontWeight: 'bold', color: '#4c669f', marginVertical: 10 },
  message: { fontSize: 20, color: '#aaa', marginBottom: 40 },
  statsBox: { backgroundColor: '#1E1E1E', padding: 20, borderRadius: 16, width: '80%', alignItems: 'center' },
  statLabel: { color: '#888', fontSize: 14, textTransform: 'uppercase' },
  statValue: { color: 'white', fontSize: 32, fontWeight: 'bold', marginTop: 5 },
  footer: { gap: 15, marginBottom: 10 },
  primaryButton: { backgroundColor: '#4c669f', padding: 18, borderRadius: 12, alignItems: 'center' },
  primaryButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  secondaryButton: { backgroundColor: '#333', padding: 18, borderRadius: 12, alignItems: 'center' },
  secondaryButtonText: { color: 'white', fontSize: 18 },
});