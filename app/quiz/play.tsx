import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView, Dimensions } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';

// --- Mock Questions Data (Still hardcoded for now) ---
const QUESTIONS = [
  {
    id: 1,
    question: "What is the chemical symbol for Gold?",
    options: ["Ag", "Au", "Gd", "Go"],
    correctAnswer: "Au"
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: "Mars"
  },
  {
    id: 3,
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["Charles Dickens", "William Shakespeare", "Mark Twain", "Jane Austen"],
    correctAnswer: "William Shakespeare"
  },
  {
    id: 4,
    question: "What is the speed of light?",
    options: ["299,792 km/s", "150,000 km/s", "1,080 km/h", "Unknown"],
    correctAnswer: "299,792 km/s"
  },
  {
    id: 5,
    question: "In which year did World War II end?",
    options: ["1940", "1945", "1950", "1939"],
    correctAnswer: "1945"
  }
];

export default function QuizPlayScreen() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  
  // REMOVED: Timer state and isPaused state
  // REMOVED: useEffect for setInterval
  // REMOVED: useEffect for resetting timer

  // --- Handle Option Selection ---
  const handleOptionPress = (option: string) => {
    setSelectedOption(option);
  };

  // --- Handle 'Next' Button ---
  const handleNext = () => {
    // 1. Calculate Score
    let currentScore = score;
    const isCorrect = selectedOption === QUESTIONS[currentQuestionIndex].correctAnswer;
    
    if (isCorrect) {
      currentScore += 10;
      setScore(currentScore);
    }

    // 2. Move to Next or Finish
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedOption(null); // Reset selection
    } else {
      finishQuiz(currentScore);
    }
  };

  const finishQuiz = (finalScore: number) => {
    router.replace({
      pathname: '/quiz/result',
      params: { score: finalScore, total: QUESTIONS.length * 10 }
    });
  };

  // --- Handle Quit ---
  const handleQuit = () => {
    // No need to pause timer anymore
    Alert.alert("Quit Quiz?", "You will lose your progress.", [
      { text: "Cancel", style: "cancel" },
      { text: "Quit", onPress: () => router.back(), style: "destructive" }
    ]);
  };

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const progress = (currentQuestionIndex + 1) / QUESTIONS.length;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      {/* --- Top Bar --- */}
      <View style={styles.topBar}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleQuit} style={styles.iconBtn}>
            <Ionicons name="close" size={24} color="white" />
          </TouchableOpacity>
          
          {/* REMOVED: Timer Badge UI */}

          <View style={styles.questionBadge}>
             <Text style={styles.questionCountText}>
               Question {currentQuestionIndex + 1}/{QUESTIONS.length}
             </Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBarBg}>
           <View style={[styles.progressBarFill, { width: `${progress * 100}%` }]} />
        </View>
      </View>

      {/* --- Main Content --- */}
      <View style={styles.content}>
        
        {/* Question Card */}
        <View style={styles.questionContainer}>
           <Text style={styles.questionText}>{currentQuestion.question}</Text>
        </View>

        {/* Options List */}
        <View style={styles.optionsContainer}>
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOption === option;
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionButton,
                  isSelected && styles.optionSelected
                ]}
                onPress={() => handleOptionPress(option)}
              >
                <View style={[styles.circle, isSelected && styles.circleSelected]}>
                  {isSelected && <View style={styles.innerCircle} />}
                </View>
                <Text style={[styles.optionText, isSelected && styles.optionTextSelected]}>
                  {option}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* --- Bottom Footer --- */}
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[styles.nextButton, !selectedOption && styles.disabledButton]} 
          onPress={handleNext}
          disabled={!selectedOption} 
        >
          <Text style={styles.nextButtonText}>
            {currentQuestionIndex === QUESTIONS.length - 1 ? "Finish" : "Next Question"}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  
  // Top Bar
  topBar: {
    backgroundColor: '#6C63FF',
    paddingTop: 50, 
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  header: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    marginBottom: 20 
  },
  iconBtn: { padding: 5, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 10 },
  
  questionBadge: { 
    paddingHorizontal: 15, 
    paddingVertical: 8, 
    backgroundColor: 'rgba(255,255,255,0.2)', 
    borderRadius: 12 
  },
  questionCountText: { color: 'white', fontSize: 16, fontWeight: '600' },
  
  progressBarBg: { height: 6, backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: 3, overflow: 'hidden' },
  progressBarFill: { height: '100%', backgroundColor: '#00C851', borderRadius: 3 },

  // Content
  content: { flex: 1, padding: 20, marginTop: 10 },
  questionContainer: { marginBottom: 30 },
  questionText: { fontSize: 24, fontWeight: 'bold', color: '#1F2937', lineHeight: 34 },

  // Options
  optionsContainer: { gap: 15 },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
  },
  optionSelected: {
    borderColor: '#6C63FF',
    backgroundColor: '#F5F3FF', 
  },
  circle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    marginRight: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  circleSelected: { borderColor: '#6C63FF' },
  innerCircle: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#6C63FF' },
  optionText: { fontSize: 16, color: '#374151', fontWeight: '500' },
  optionTextSelected: { color: '#6C63FF', fontWeight: 'bold' },

  // Footer
  footer: { padding: 20, backgroundColor: 'white', borderTopWidth: 1, borderColor: '#F3F4F6' },
  nextButton: {
    backgroundColor: '#6C63FF',
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  disabledButton: { backgroundColor: '#C7C7CC', elevation: 0 },
  nextButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});