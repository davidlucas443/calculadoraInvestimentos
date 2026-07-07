import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarStyle: { display: 'none' } }}>
      <Tabs.Screen name="dashboard" />
      <Tabs.Screen name="assets" />
      <Tabs.Screen name="timeline" />
      <Tabs.Screen name="goals" />
      <Tabs.Screen name="calculators" />
      <Tabs.Screen name="cashflow" />
      <Tabs.Screen name="reports" />
      <Tabs.Screen name="settings" />
    </Tabs>
  );
}
