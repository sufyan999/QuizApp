import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert, SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// 1. Import Firebase
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebaseConfig';

export default function QuizPlayScreen() {
    const { quizId, quizName } = useLocalSearchParams(); // Get Quiz ID

    const [questions, setQuestions] = useState<any[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [score, setScore] = useState(0);
    const [loading, setLoading] = useState(true);

    // --- Timer State (5 Minutes = 300 Seconds) ---
    const [timeLeft, setTimeLeft] = useState(300); 

    // 2. Fetch Questions from Firestore
    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                if (!quizId) return;
                
                const qColl = collection(db, "quizzes", quizId as string, "questions");
                const snapshot = await getDocs(qColl);
                
                const loadedQuestions = snapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                }));

                setQuestions(loadedQuestions);
            } catch (error) {
                Alert.alert("Error", "Failed to load questions.");
                router.back();
            } finally {
                setLoading(false);
            }
        };

        fetchQuestions();
    }, [quizId]);

    // 3. Timer Logic
    useEffect(() => {
        if (loading) return;
        if (timeLeft <= 0) {
            finishQuiz(score); // Auto-finish when time is up
            return;
        }

        const timerId = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timerId); // Cleanup
    }, [timeLeft, loading]);

    // Format Time (MM:SS)
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    };

    const handleOptionPress = (option: string) => {
        setSelectedOption(option);
    };

    const handleNext = () => {
        let currentScore = score;
        const currentQ = questions[currentQuestionIndex];

        // Check Answer
        if (selectedOption === currentQ.correct) {
            currentScore += 10;
            setScore(currentScore);
        }

        // Move Next or Finish
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedOption(null);
        } else {
            finishQuiz(currentScore);
        }
    };

    const finishQuiz = (finalScore: number) => {
        // Navigate to result
        router.replace({
            pathname: '/quiz/result',
            params: { 
                score: finalScore, 
                total: questions.length * 10,
                quizName: quizName 
            }
        });
    };

    const handleQuit = () => {
        Alert.alert("Quit Quiz?", "You will lose your progress.", [
            { text: "Cancel", style: "cancel" },
            { text: "Quit", onPress: () => router.back(), style: "destructive" }
        ]);
    };

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color="#6C63FF" />
                <Text style={{ marginTop: 10, color: '#666' }}>Loading Quiz...</Text>
            </View>
        );
    }

    if (questions.length === 0) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <Text>No questions found for this quiz.</Text>
                <TouchableOpacity onPress={() => router.back()} style={{marginTop: 20}}>
                    <Text style={{color: 'blue'}}>Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const currentQuestion = questions[currentQuestionIndex];
    const progress = (currentQuestionIndex + 1) / questions.length;

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar style="light" />
            
            {/* --- Top Bar --- */}
            <View style={styles.topBar}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={handleQuit} style={styles.iconBtn}>
                        <Ionicons name="close" size={24} color="white" />
                    </TouchableOpacity>
                    
                    {/* TIMER DISPLAY */}
                    <View style={styles.timerBadge}>
                        <Ionicons name="time-outline" size={20} color="white" style={{ marginRight: 5 }} />
                        <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
                    </View>

                    <View style={styles.questionBadge}>
                        <Text style={styles.questionCountText}>
                            {currentQuestionIndex + 1}/{questions.length}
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
                    {currentQuestion.options.map((option: string, index: number) => {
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
                        {currentQuestionIndex === questions.length - 1 ? "Finish" : "Next Question"}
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
    
    timerBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)'
    },
    timerText: { color: 'white', fontWeight: 'bold', fontSize: 16, fontVariant: ['tabular-nums'] },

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
    questionText: { fontSize: 22, fontWeight: 'bold', color: '#1F2937', lineHeight: 32 },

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