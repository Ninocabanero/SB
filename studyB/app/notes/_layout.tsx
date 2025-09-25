import { Ionicons } from '@expo/vector-icons';
import { Link, Stack } from 'expo-router';
import { TouchableOpacity } from 'react-native';

export default function NotesLayout() {
	return (
		<Stack>
			<Stack.Screen
				name="index"
				options={{
					title: 'Notes',
					headerRight: () => (
						<Link href="/notes/add" asChild>
							<TouchableOpacity hitSlop={12}>
								<Ionicons name="add-circle" size={26} color="#2563EB" />
							</TouchableOpacity>
						</Link>
					),
				}}
			/>
			<Stack.Screen name="add" options={{ title: 'Add Subject' }} />
			<Stack.Screen name="[subjectId]" options={{ title: 'Subject' }} />
		</Stack>
	);
}
