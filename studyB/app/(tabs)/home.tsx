import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';

export default function HomeScreen() {
	const { user } = useAuth();
	const username = user?.user_metadata?.username || user?.email?.split('@')[0] || 'User';

	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.header}>
				<Text style={styles.greeting}>Hi, {username}</Text>
				<Text style={styles.subtext}>Here is your activity today,</Text>
			</View>

			<View style={styles.cardsRow}>
				<View style={styles.statCard}>
					<Ionicons name="book-outline" size={24} color="#2563EB" />
					<Text style={styles.statNumber}>18</Text>
					<Text style={styles.statLabel}>Assigments</Text>
				</View>
				<View style={styles.statCard}>
					<Ionicons name="layers-outline" size={24} color="#F59E0B" />
					<Text style={styles.statNumber}>12</Text>
					<Text style={styles.statLabel}>Total Subject</Text>
				</View>
			</View>

			<View style={styles.shortcutsRow}>
				{/* Notes shortcut as a button */}
				<View style={styles.shortcut} onStartShouldSetResponder={() => true} onResponderRelease={() => router.push('/notes')}>
					<View style={[styles.shortcutIcon, { backgroundColor: '#1E3A8A' }]}>
						<Ionicons name="document-text-outline" size={22} color="#FFFFFF" />
					</View>
					<Text style={styles.shortcutText}>Notes</Text>
				</View>
				<View style={styles.shortcut}>
					<View style={[styles.shortcutIcon, { backgroundColor: '#F59E0B' }]}>
						<Ionicons name="game-controller-outline" size={22} color="#FFFFFF" />
					</View>
					<Text style={styles.shortcutText}>Quiz{"\n"}Game</Text>
				</View>
			</View>

			<View style={styles.studyCard}>
				<Text style={styles.studyTitle}>Study Mode</Text>
				<View style={styles.studyArt}>
					<Ionicons name="school-outline" size={42} color="#E0F2FE" />
				</View>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: '#F3F4F6' },
	header: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 24 },
	greeting: { fontSize: 22, fontWeight: '700', color: '#111827' },
	subtext: { marginTop: 6, color: '#6B7280' },
	cardsRow: { flexDirection: 'row', gap: 14, paddingHorizontal: 20 },
	statCard: {
		flex: 1,
		backgroundColor: '#FFFFFF',
		borderRadius: 12,
		paddingVertical: 18,
		alignItems: 'center',
		gap: 6,
		shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: 2 }, shadowRadius: 6, elevation: 2,
	},
	statNumber: { fontSize: 20, fontWeight: '700', color: '#1F2937' },
	statLabel: { marginTop: 2, color: '#9CA3AF' },
	shortcutsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 24 },
	shortcut: { alignItems: 'center' },
	shortcutIcon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
	shortcutText: { marginTop: 8, color: '#374151', textAlign: 'center' },
	studyCard: {
		marginHorizontal: 20,
		borderRadius: 18,
		padding: 20,
		backgroundColor: '#7DD3FC',
		marginBottom: 20,
		alignItems: 'center',
	},
	studyTitle: { color: '#0C4A6E', fontWeight: '700', fontSize: 16, marginBottom: 12 },
	studyArt: { width: 88, height: 88, borderRadius: 44, backgroundColor: '#0EA5E9', alignItems: 'center', justifyContent: 'center' },
});
