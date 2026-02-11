import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,
    FlatList,
    RefreshControl,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

// 1. Import Firebase
import { collection, getDocs } from 'firebase/firestore';
import { auth, db } from '../../firebaseConfig';

// Helper to generate pastel colors cyclically
const CARD_COLORS = [
    { bg: '#E0E7FF', icon: '#6C63FF' }, // Indigo
    { bg: '#FCE7F3', icon: '#DB2777' }, // Pink
    { bg: '#DCFCE7', icon: '#16A34A' }, // Green
    { bg: '#FEF3C7', icon: '#D97706' }, // Amber
    { bg: '#E0F2FE', icon: '#0284C7' }, // Blue
    { bg: '#F3E8FF', icon: '#9333EA' }, // Purple
];

export default function DashboardScreen() {
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [userName, setUserName] = useState('Quizzer');

    // 2. Fetch Data from Firestore
    const fetchData = async () => {
        try {
            // Get User Name
            if (auth.currentUser?.displayName) {
                setUserName(auth.currentUser.displayName.split(' ')[0]); // First name only
            }

            // Get Quizzes
            const querySnapshot = await getDocs(collection(db, "quizzes"));
            const fetchedData: any[] = [];
            
            querySnapshot.forEach((doc) => {
                fetchedData.push({
                    id: doc.id,
                    ...doc.data()
                });
            });

            setCategories(fetchedData);
        } catch (error) {
            console.error("Error fetching quizzes:", error);
            Alert.alert("Error", "Could not load quizzes.");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchData();
    };

    const renderHeader = () => (
        <View style={styles.navBar}>
            <View>
                <Text style={styles.greeting}>Hi, {userName}! 👋</Text>
                <Text style={styles.subGreeting}>Ready to learn something new?</Text>
            </View>

            <View style={styles.navIcons}>
                <TouchableOpacity 
                    style={styles.iconBtn} 
                    onPress={() => router.push('/main/settings')}
                >
                    <Ionicons name="settings-outline" size={24} color="#1F2937" />
                </TouchableOpacity>

                <TouchableOpacity 
                    style={styles.iconBtn}
                    onPress={() => router.push('/main/profile')}
                >
                    <Ionicons name="person-outline" size={24} color="#1F2937" />
                </TouchableOpacity>
            </View>
        </View>
    );

    const renderCategory = ({ item, index }: { item: any, index: number }) => {
        // Assign color based on index
        const theme = CARD_COLORS[index % CARD_COLORS.length];

        return (
            <TouchableOpacity 
                style={[styles.card, { backgroundColor: theme.bg }]}
                onPress={() => {
                    router.push({
                        pathname: '/quiz/category',
                        params: { id: item.id, name: item.title }
                    });
                }}
            >
                <View style={styles.iconContainer}>
                    {/* Use the icon string from Firestore */}
                    <Ionicons name={item.icon as any} size={32} color={theme.icon} />
                </View>
                <Text style={[styles.cardTitle, { color: theme.icon }]}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>Start Quiz</Text>
            </TouchableOpacity>
        );
    };

    return (
        <View style={styles.container}>
            {renderHeader()}
            
            {loading ? (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <ActivityIndicator size="large" color="#4c669f" />
                </View>
            ) : (
                <FlatList
                    ListHeaderComponent={
                        <Text style={styles.sectionTitle}>Available Courses</Text>
                    }
                    data={categories}
                    renderItem={renderCategory}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    columnWrapperStyle={styles.row}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{ paddingBottom: 100 }}
                    refreshControl={
                        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
                    }
                />
            )}

            
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F9FAFB', paddingHorizontal: 20, paddingTop: 60 },
    
    // --- Header ---
    navBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
    },
    greeting: { fontSize: 24, fontWeight: 'bold', color: '#1F2937' },
    subGreeting: { fontSize: 14, color: '#9CA3AF', marginTop: 2 },
    
    navIcons: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    
    iconBtn: {
        width: 45,
        height: 45,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowOffset: { width: 0, height: 2 },
    },

    // --- Grid ---
    sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#1F2937', marginBottom: 15 },
    row: { justifyContent: 'space-between' },
    card: {
        width: '48%',
        height: 160, // Slightly taller for better spacing
        borderRadius: 24,
        padding: 16,
        marginBottom: 16,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 3.84,
        elevation: 2,
    },
    iconContainer: { 
        width: 55, 
        height: 55, 
        borderRadius: 27.5, 
        backgroundColor: 'rgba(255,255,255,0.8)', 
        justifyContent: 'center', 
        alignItems: 'center', 
        marginBottom: 12 
    },
    cardTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 4, textAlign: 'center' },
    cardSubtitle: { fontSize: 12, color: '#6B7280', opacity: 0.8 },
});