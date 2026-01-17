import { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const SLIDES = [
  {
    id: 1,
    title: "Welcome to QuizApp",
    description: "Challenge yourself with thousands of questions across different categories.",
    icon: "school-outline"
  },
  {
    id: 2,
    title: "Track Your Progress",
    description: "Earn badges, climb the leaderboard, and see how you improve over time.",
    icon: "stats-chart-outline"
  },
  {
    id: 3,
    title: "Ready to Play?",
    description: "Join the community and start your journey to becoming a trivia master.",
    icon: "rocket-outline"
  }
];

export default function Onboarding() {
  const router = useRouter();
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const handleNext = () => {
    if (currentSlideIndex < SLIDES.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    } else {
      router.replace('../main/dashboard');
    }
  };

  const handleSkip = () => {
    router.replace('../main/dashboard');
  };

  const currentSlide = SLIDES[currentSlideIndex];

  return (
    <SafeAreaView style={styles.container}>
      {/* Skip Button */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Slide Content */}
      <View style={styles.contentContainer}>
        <Ionicons name={currentSlide.icon as any} size={120} color="#FFD700" style={styles.icon} />
        <Text style={styles.title}>{currentSlide.title}</Text>
        <Text style={styles.description}>{currentSlide.description}</Text>
      </View>

      {/* Pagination Dots */}
      <View style={styles.dotsContainer}>
        {SLIDES.map((_, index) => (
          <View 
            key={index} 
            style={[
              styles.dot, 
              currentSlideIndex === index && styles.activeDot
            ]} 
          />
        ))}
      </View>

      {/* Action Button */}
      <TouchableOpacity style={styles.button} onPress={handleNext}>
        <Text style={styles.buttonText}>
          {currentSlideIndex === SLIDES.length - 1 ? "Get Started" : "Next"}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', padding: 20, justifyContent: 'space-between' },
  skipButton: { alignSelf: 'flex-end', padding: 10 },
  skipText: { color: '#888', fontSize: 16 },
  contentContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20 },
  icon: { marginBottom: 40 },
  title: { fontSize: 28, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 15 },
  description: { fontSize: 16, color: '#aaa', textAlign: 'center', lineHeight: 24 },
  dotsContainer: { flexDirection: 'row', justifyContent: 'center', marginBottom: 30 },
  dot: { height: 10, width: 10, borderRadius: 5, backgroundColor: '#333', marginHorizontal: 5 },
  activeDot: { backgroundColor: '#FFD700', width: 20 },
  button: { backgroundColor: '#4c669f', padding: 18, borderRadius: 12, alignItems: 'center', marginBottom: 20 },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});