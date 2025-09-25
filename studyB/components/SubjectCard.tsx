import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export type SubjectCardProps = {
	name: string;
	icon: string; // Ionicons name
	color: string; // hex color string
	onPress?: () => void;
};

export default function SubjectCard({ name, icon, color, onPress }: SubjectCardProps) {
	return (
		<TouchableOpacity activeOpacity={0.9} onPress={onPress} style={styles.card}>
			<View style={[styles.iconWrap, { backgroundColor: color }]}>
				<Ionicons name={icon as any} size={22} color="#FFFFFF" />
			</View>
			<Text style={styles.name} numberOfLines={1}>{name}</Text>
			<Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
		</TouchableOpacity>
	);
}

const styles = StyleSheet.create({
	card: {
		borderRadius: 14,
		paddingVertical: 14,
		paddingHorizontal: 16,
		flexDirection: 'row',
		alignItems: 'center',
		gap: 12,
		backgroundColor: '#FFFFFF',
		shadowColor: '#000',
		shadowOpacity: 0.06,
		shadowOffset: { width: 0, height: 2 },
		shadowRadius: 6,
		elevation: 2,
	},
	iconWrap: {
		width: 40,
		height: 40,
		borderRadius: 12,
		alignItems: 'center',
		justifyContent: 'center',
	},
	name: {
		flex: 1,
		fontSize: 16,
		color: '#111827',
		fontWeight: '600',
	},
});
