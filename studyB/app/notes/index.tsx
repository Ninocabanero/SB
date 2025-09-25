import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import SubjectCard from '../../components/SubjectCard';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

type Subject = {
	id: number;
	name: string;
	icon: string;
	color: string;
	user_id: string;
	created_at: string;
};

export default function NotesIndexScreen() {
	const { user } = useAuth();
	const [subjects, setSubjects] = useState<Subject[]>([]);
	const [loading, setLoading] = useState(true);
	const [refreshing, setRefreshing] = useState(false);

	const fetchSubjects = useCallback(async () => {
		if (!user) return;
		setLoading(true);
		const { data, error } = await supabase
			.from('subjects')
			.select('id,name,icon,color,user_id,created_at')
			.eq('user_id', user.id)
			.order('created_at', { ascending: false });
		if (!error && data) setSubjects(data);
		setLoading(false);
	}, [user]);

	useEffect(() => {
		fetchSubjects();
	}, [fetchSubjects]);

	const onRefresh = useCallback(async () => {
		setRefreshing(true);
		await fetchSubjects();
		setRefreshing(false);
	}, [fetchSubjects]);

	if (loading && subjects.length === 0) {
		return (
			<View style={styles.center}>
				<ActivityIndicator size="large" color="#2563EB" />
				<Text style={styles.muted}>Loading subjects...</Text>
			</View>
		);
	}

	return (
		<View style={styles.container}>
			{subjects.length === 0 ? (
				<View style={styles.emptyWrap}>
					<View style={styles.emptyIcon}>
						<Ionicons name="book-outline" size={32} color="#60A5FA" />
					</View>
					<Text style={styles.emptyTitle}>No subjects yet</Text>
					<Text style={styles.emptyText}>Add your first subject to start taking notes.</Text>
					<Link href="/notes/add" asChild>
						<TouchableOpacity style={styles.primaryBtn}>
							<Ionicons name="add" size={18} color="#FFFFFF" />
							<Text style={styles.primaryBtnText}>Add Subject</Text>
						</TouchableOpacity>
					</Link>
				</View>
			) : (
				<FlatList
					contentContainerStyle={{ padding: 16, gap: 12 }}
					data={subjects}
					keyExtractor={(item) => String(item.id)}
					refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
					renderItem={({ item }) => (
						<SubjectCard
							name={item.name}
							icon={item.icon}
							color={item.color}
							onPress={() => router.push(`/notes/${item.id}`)}
						/>
					)}
				/>
			)}
		</View>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: '#F3F4F6' },
	center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
	muted: { marginTop: 8, color: '#6B7280' },
	emptyWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
	emptyIcon: { width: 72, height: 72, borderRadius: 20, backgroundColor: '#E0F2FE', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
	emptyTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },
	emptyText: { marginTop: 6, textAlign: 'center', color: '#6B7280' },
	primaryBtn: { marginTop: 16, backgroundColor: '#2563EB', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 12, flexDirection: 'row', alignItems: 'center', gap: 8 },
	primaryBtnText: { color: '#FFFFFF', fontWeight: '600' },
});
