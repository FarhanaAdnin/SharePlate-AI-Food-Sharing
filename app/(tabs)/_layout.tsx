import { Tabs } from 'expo-router';
import { Feather, Ionicons } from '@expo/vector-icons';
import { View, StyleSheet, Platform } from 'react-native';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

export default function TabsLayout() {
  const { userRole } = useApp();
  const isDonor = userRole === 'DONOR';
  // If not donor (e.g. Recipient or Guest), we show AI tab functionality
  const showAiTab = !isDonor;

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          height: Platform.OS === 'ios' ? 90 : 80,
          paddingHorizontal: 10,
          paddingTop: 10,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          backgroundColor: 'white',
          position: 'absolute',
          bottom: 0,
          borderTopWidth: 0,
          elevation: 10,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.1,
          shadowRadius: 10,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.gray400,
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '700',
          marginBottom: 10,
          letterSpacing: 0.5,
          textTransform: 'uppercase',
        },
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
              <Feather name="home" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="browse"
        options={{
          title: 'Browse',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
               <Feather name="grid" size={24} color={color} />
            </View>
          ),
        }}
      />

      {/* Conditional Add Button for Donors Only */}
      <Tabs.Screen
        name="add"
        options={{
          title: '', // No label for the middle button
          href: isDonor ? '/(tabs)/add' : null, // Disable link if not donor
          tabBarIcon: ({ focused }) => (
             <View style={styles.addButton}>
                <Feather name="plus" size={32} color={COLORS.white} />
             </View>
          ),
          tabBarItemStyle: isDonor ? { marginTop: -30 } : { display: 'none' }, // Hide if not donor
        }}
      />

      {/* Conditional AI Button for Recipients Only */}
      <Tabs.Screen
        name="ai"
        options={{
          title: 'AI Match',
          href: showAiTab ? '/(tabs)/ai' : null,
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
                <Ionicons name="sparkles" size={24} color={color} />
            </View>
          ),
          tabBarItemStyle: showAiTab ? {} : { display: 'none' },
        }}
      />

      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chat',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
                {/* Changed Icon to Message Square */}
               <Feather name="message-square" size={24} color={color} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <View style={[styles.iconContainer, focused && styles.activeIcon]}>
               <Feather name="user" size={24} color={color} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  activeIcon: {
    backgroundColor: COLORS.green50,
  },
  addButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  }
});