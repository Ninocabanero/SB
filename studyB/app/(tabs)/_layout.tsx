import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
	return (
		<Tabs
			initialRouteName="home"
			screenOptions={{
				headerShown: false,
				tabBarShowLabel: false,
				tabBarHideOnKeyboard: true,
				tabBarActiveTintColor: '#2563EB',
				tabBarInactiveTintColor: '#9CA3AF',
				tabBarStyle: {
					position: 'absolute',
					left: 16,
					right: 16,
					bottom: 28,
					height: 68,
					paddingBottom: 22,
					paddingTop: 10,
					borderRadius: 20,
					backgroundColor: '#FFFFFF',
					shadowColor: '#000',
					shadowOpacity: 0.16,
					shadowOffset: { width: 0, height: 6 },
					shadowRadius: 14,
					elevation: 10,
					borderTopWidth: 0,
				},
			}}
		>
			<Tabs.Screen
				name="home"
				options={{
					tabBarIcon: ({ color, focused }) => (
						<Ionicons name={focused ? 'home' : 'home-outline'} size={26} color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="calendar"
				options={{
					tabBarIcon: ({ color, focused }) => (
						<Ionicons name={focused ? 'calendar' : 'calendar-outline'} size={26} color={color} />
					),
				}}
			/>
			<Tabs.Screen
				name="profile"
				options={{
					tabBarIcon: ({ color, focused }) => (
						<Ionicons name={focused ? 'person' : 'person-outline'} size={26} color={color} />
					),
				}}
			/>
		</Tabs>
	);
}
