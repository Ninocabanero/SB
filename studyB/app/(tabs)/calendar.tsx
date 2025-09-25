import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const WeekHeader = () => (
	<View style={styles.weekRow}>
		{['S','M','T','W','T','F','S'].map((d, i) => (
			<Text key={`${d}-${i}`} style={styles.weekLabel}>{d}</Text>
		))}
	</View>
);

export default function CalendarScreen() {
	return (
		<SafeAreaView style={styles.container}>
			<View style={styles.headerRow}>
				<Text style={styles.title}>All Assignments</Text>
				<View style={styles.headerActions}>
					<View style={styles.circleBtn}>
						<Ionicons name="calendar-outline" size={18} color="#FFFFFF" />
					</View>
					<View style={styles.squareBtn}>
						<Ionicons name="filter-outline" size={18} color="#6B7280" />
					</View>
				</View>
			</View>

			<View style={styles.monthRow}>
				<Text style={styles.monthText}>August</Text>
				<View style={styles.monthArrows}>
					<Ionicons name="chevron-back" size={18} color="#6B7280" />
					<Ionicons name="chevron-forward" size={18} color="#6B7280" />
				</View>
			</View>

			<WeekHeader />

			<View style={styles.calendarGrid}>
				{Array.from({ length: 35 }).map((_, i) => {
					const isSelected = i === 11; // highlight 6th like design
					return (
						<View key={i} style={[styles.dayCell, isSelected && styles.daySelected]}>
							<Text style={[styles.dayText, isSelected && styles.dayTextSelected]}>{(i % 31) + 1}</Text>
						</View>
					);
				})}
			</View>

			<View style={styles.sheet}>
				<View style={styles.grabber} />

				<View style={styles.itemRow}>
					<View style={[styles.bullet, { backgroundColor: '#10B981' }]}>
						<Ionicons name="book-outline" size={16} color="#FFFFFF" />
					</View>
					<View style={styles.itemBody}>
						<Text style={styles.itemTitle}>Must Study</Text>
						<Text style={styles.itemMeta}>12/08/2021</Text>
					</View>
					<Text style={styles.itemRight}>3 Days</Text>
				</View>

				<View style={styles.separator} />

				<View style={styles.itemRow}>
					<View style={[styles.bullet, { backgroundColor: '#7F1D1D' }]}>
						<Ionicons name="calculator-outline" size={16} color="#FFFFFF" />
					</View>
					<View style={styles.itemBody}>
						<Text style={styles.itemTitle}>Math Assignment</Text>
						<Text style={styles.itemMeta}>12/08/2021</Text>
					</View>
					<Text style={styles.itemRight}>3 Days</Text>
				</View>

				<View style={styles.separator} />

				<View style={styles.itemRow}>
					<View style={[styles.bullet, { backgroundColor: '#F59E0B' }]}>
						<Ionicons name="happy-outline" size={16} color="#FFFFFF" />
					</View>
					<View style={styles.itemBody}>
						<Text style={styles.itemTitle}>Relax</Text>
						<Text style={styles.itemMeta}>12/08/2021</Text>
					</View>
					<Text style={styles.itemRight}>3 Days</Text>
				</View>
			</View>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, backgroundColor: '#F3F4F6', paddingHorizontal: 16 },
	headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8, paddingBottom: 12 },
	title: { fontSize: 20, fontWeight: '700', color: '#111827' },
	headerActions: { flexDirection: 'row', gap: 12 },
	circleBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#60A5FA', alignItems: 'center', justifyContent: 'center' },
	squareBtn: { width: 36, height: 36, borderRadius: 8, backgroundColor: '#E5E7EB', alignItems: 'center', justifyContent: 'center' },
	monthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 6, marginBottom: 8 },
	monthText: { color: '#374151', fontWeight: '600' },
	monthArrows: { flexDirection: 'row', gap: 16, alignItems: 'center' },
	arrow: { color: '#6B7280', fontSize: 18 },
	weekRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 6, marginTop: 6 },
	weekLabel: { width: 32, textAlign: 'center', color: '#9CA3AF' },
	calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingTop: 8 },
	dayCell: {
		width: 44,
		height: 44,
		marginVertical: 6,
		borderRadius: 22,
		justifyContent: 'center',
		alignItems: 'center',
	},
	daySelected: { backgroundColor: '#2563EB' },
	dayText: { color: '#6B7280' },
	dayTextSelected: { color: '#FFFFFF', fontWeight: '600' },
	sheet: {
		backgroundColor: '#FFFFFF',
		borderTopLeftRadius: 16,
		borderTopRightRadius: 16,
		padding: 16,
		marginTop: 8,
		shadowColor: '#000', shadowOpacity: 0.05, shadowOffset: { width: 0, height: -2 }, shadowRadius: 6, elevation: 2,
	},
	grabber: { alignSelf: 'center', width: 60, height: 4, borderRadius: 2, backgroundColor: '#E5E7EB', marginBottom: 12 },
	itemRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10 },
	bullet: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
	itemBody: { flex: 1, marginLeft: 12 },
	itemTitle: { fontWeight: '600', color: '#111827' },
	itemMeta: { marginTop: 2, color: '#9CA3AF' },
	itemRight: { color: '#9CA3AF' },
	separator: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 6 },
});
