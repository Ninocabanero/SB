import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { Alert, FlatList, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

const ICONS = [
	'book-outline','document-text-outline','school-outline','flask-outline','calculator-outline','code-slash-outline',
	'construct-outline','musical-notes-outline','color-palette-outline','earth-outline','language-outline',
	'mic-outline','desktop-outline','bug-outline','leaf-outline','medkit-outline','game-controller-outline',
];

const COLORS = ['#2563EB','#10B981','#F59E0B','#EF4444','#8B5CF6','#0EA5E9','#F97316','#14B8A6'];

export default function AddSubjectScreen() {
	const { user } = useAuth();
	const [name, setName] = useState('');
	const [icon, setIcon] = useState(ICONS[0]);
	const [color, setColor] = useState(COLORS[0]);
	const [saving, setSaving] = useState(false);

	const nameTrimmed = useMemo(() => name.trim(), [name]);

	const handleSave = async () => {
		if (!user) return;
		if (!nameTrimmed) {
			Alert.alert('Validation', 'Subject name is required.');
			return;
		}
		setSaving(true);

		const { data: exists, error: existsErr } = await supabase
			.from('subjects')
			.select('id')
			.eq('user_id', user.id)
			.ilike('name', nameTrimmed);

		if (!existsErr && exists && exists.length > 0) {
			setSaving(false);
			Alert.alert('Validation', 'You already have a subject with this name.');
			return;
		}

		const { error } = await supabase.from('subjects').insert({
			name: nameTrimmed,
			icon,
			color,
			user_id: user.id,
		});

		setSaving(false);

		if (error) {
			Alert.alert('Error', error.message);
			return;
		}

		router.replace('/notes');
	};

	return (
		<SafeAreaView style={{ flex: 1, backgroundColor: '#F3F4F6' }}>
			<KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
				<View style={styles.container}>
					<View style={styles.card}>
						<Text style={styles.label}>Subject name</Text>
						<TextInput
							value={name}
							onChangeText={setName}
							placeholder="e.g. Math, Biology"
							placeholderTextColor="#9CA3AF"
							style={styles.input}
							autoCapitalize="words"
							autoCorrect
							editable={!saving}
						/>

						<Text style={[styles.label, { marginTop: 16 }]}>Choose an icon</Text>
						<FlatList
							data={ICONS}
							numColumns={6}
							columnWrapperStyle={{ justifyContent: 'space-between' }}
							keyExtractor={(i) => i}
							renderItem={({ item }) => (
								<TouchableOpacity
									style={[styles.iconCell, item === icon && styles.iconCellActive]}
									onPress={() => setIcon(item)}
									disabled={saving}
								>
									<Ionicons name={item as any} size={22} color={item === icon ? '#2563EB' : '#6B7280'} />
								</TouchableOpacity>
							)}
							style={{ marginTop: 8 }}
						/>

						<Text style={[styles.label, { marginTop: 16 }]}>Pick a color</Text>
						<View style={styles.colorsRow}>
							{COLORS.map((c) => (
								<TouchableOpacity key={c} onPress={() => setColor(c)} disabled={saving} style={[styles.colorDot, { backgroundColor: c }, color === c && styles.colorDotActive]} />
							))}
						</View>
					</View>
				</View>

				<View style={styles.bottomBar}>
					<TouchableOpacity style={[styles.saveBtn, saving && { opacity: 0.6 }]} disabled={saving} onPress={handleSave}>
						<Text style={styles.saveText}>{saving ? 'Saving…' : 'Save'}</Text>
					</TouchableOpacity>
				</View>
			</KeyboardAvoidingView>
		</SafeAreaView>
	);
}

const styles = StyleSheet.create({
	container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
	card: {
		width: '100%',
		backgroundColor: '#FFFFFF',
		borderRadius: 18,
		padding: 16,
		shadowColor: '#000', shadowOpacity: 0.08, shadowOffset: { width: 0, height: 4 }, shadowRadius: 10, elevation: 4,
	},
	label: { color: '#374151', fontWeight: '600', marginBottom: 8 },
	input: {
		borderWidth: 1,
		borderColor: '#E5E7EB',
		borderRadius: 12,
		paddingHorizontal: 14,
		paddingVertical: 12,
		color: '#111827',
		fontSize: 16,
	},
	iconCell: {
		width: 48, height: 48, borderRadius: 12, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginBottom: 10,
	},
	iconCellActive: { backgroundColor: '#EFF6FF', borderWidth: 1, borderColor: '#2563EB' },
	colorsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 6 },
	colorDot: { width: 32, height: 32, borderRadius: 16 },
	colorDotActive: { borderWidth: 2, borderColor: '#111827' },
	bottomBar: {
		position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: 'transparent', padding: 16,
	},
	saveBtn: { backgroundColor: '#2563EB', paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
	saveText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
