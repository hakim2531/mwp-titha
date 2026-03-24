import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ 
      headerShown: false,
     
      tabBarInactiveTintColor: '#aaa',
      headerStyle: { backgroundColor: '#02214b' }, // Warna navbar & footer
      headerTintColor: '#fff',
      tabBarStyle: { display:'none' },
    }}>
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Eksplor', 
          tabBarIcon: ({color}) => <Ionicons name="grid-outline" size={24} color={color}/> 
        }} 
      />
      <Tabs.Screen 
        name="wishlist" 
        options={{ 
          title: 'Wishlist', 
          tabBarIcon: ({color}) => <Ionicons name="heart-outline" size={24} color={color}/> 
        }} 
      />
    </Tabs>
  );
}