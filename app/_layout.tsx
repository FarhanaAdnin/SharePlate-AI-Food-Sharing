import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from '../context/AppContext';

export default function RootLayout() {
  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(tabs)" />
        
        {/* Modals and Sub-screens */}
        <Stack.Screen name="claimed" options={{ 
          presentation: 'modal',
          headerShown: true,
          title: 'My Claimed Food',
          headerBackTitle: 'Back'
        }} />
        
        <Stack.Screen name="food-details/[id]" options={{ 
          headerShown: true,
          title: 'Food Details',
          headerBackTitle: 'Back',
          headerTintColor: '#2E7D58'
        }} />

        <Stack.Screen name="edit-listing" options={{ 
          presentation: 'modal',
          headerShown: true,
          title: 'Manage Listing',
        }} />

        <Stack.Screen name="notifications" options={{ 
          presentation: 'modal',
          headerShown: true,
          title: 'Notifications',
        }} />

        <Stack.Screen name="chat-room" options={{ 
          headerShown: false, // Custom header in file
        }} />

         <Stack.Screen name="create-group" options={{ 
          presentation: 'modal',
          headerShown: true,
          title: 'Create Community Group',
        }} />

        <Stack.Screen name="group-members" options={{ 
          presentation: 'modal',
          headerShown: false, // Custom header in file
        }} />

        <Stack.Screen name="donation-history" options={{ 
          headerShown: true,
          title: 'Donation History',
          headerTintColor: '#2E7D58'
        }} />

        <Stack.Screen name="pickup" options={{ 
          presentation: 'modal',
          headerShown: true,
          title: 'Confirm Pickup',
        }} />

        <Stack.Screen name="reviews" options={{ 
          headerShown: true,
          title: 'Reviews & Ratings',
          headerTintColor: '#2E7D58'
        }} />

        <Stack.Screen name="edit-profile" options={{ 
          headerShown: false, // Custom header in file
        }} />

        {/* Admin Routes */}
        <Stack.Screen name="admin/login" options={{ headerShown: false }} />
        <Stack.Screen name="admin/dashboard" options={{ headerShown: false }} />
        <Stack.Screen name="admin/users" options={{ 
          headerShown: false, // Using custom header in file
        }} />
        <Stack.Screen name="admin/listings" options={{ 
          headerShown: true,
          title: 'Manage All Listings',
          headerTintColor: '#2E7D58'
        }} />
        <Stack.Screen name="admin/analytics" options={{ 
          headerShown: false, // Using custom header in file
        }} />
        <Stack.Screen name="admin/settings" options={{ 
          headerShown: true,
          title: 'AI & System Settings',
          headerTintColor: '#2E7D58'
        }} />
      </Stack>
    </AppProvider>
  );
}