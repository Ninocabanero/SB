import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

export default function SubjectDetailScreen() {
	const { subjectId } = useLocalSearchParams<{ subjectId: string }>();
	const { user } = useAuth();
	const [subject, setSubject] = useState<any>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const load = async () => {
			if (!user || !subjectId) return;
			setLoading(true);
			const { data, error } = await supabase
				.from('subjects')
				.select('id,name,icon,color')
				.eq('user_id', user.id)
				.eq('id', Number(subjectId))
				.single();
			if (!error) setSubject(data);
			setLoading(false);
		};
		load();
	}, [user, subjectId]);

	if (loading) {
		return (
			<View style={styles.center}>
				<ActivityIndicator size="large" color="#2563EB" />
				<Text style={{ marginTop: 8, color: '#6B7280' }}>Loading subject…</Text>
			</View>
		);
	}

	if (!subject) {
		return (
			<View style={styles.center}>
				<Text style={{ color: '#6B7280' }}>Subject not found.</Text>
			</View>
		);
	}

	return (
		<View style={styles.container}>
			<Text style={styles.title}>{subject.name}</Text>
			<Text style={styles.muted}>Notes list placeholder — add your notes UI here.</Text>
			<FlatList
				contentContainerStyle={{ paddingVertical: 16 }}
				data={[]}
				keyExtractor={(i, idx) => String(idx)}
				renderItem={() => null}
				ListEmptyComponent={<Text style={{ color: '#9CA3AF' }}>No notes yet.</Text>}
			/>
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: '#F3F4F6', paddingHorizontal: 16, paddingTop: 16 },
	title: { fontSize: 20, fontWeight: '700', color: '#111827' },
	muted: { marginTop: 6, color: '#6B7280' },
	center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
