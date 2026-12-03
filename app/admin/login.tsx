import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../constants/theme';
import { Feather } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';

export default function AdminLogin() {
  const router = useRouter();
  const { setUserRole, setUserProfile } = useApp();
  
  const [adminId, setAdminId] = useState('');
  const [key, setKey] = useState('');

  const handleLogin = () => {
    // Simple mock validation
    if (adminId.trim() === 'admin' && key === 'admin') {
        setUserRole('ADMIN');
        setUserProfile({ name: 'System Admin', email: 'admin@shareplate.com' });
        router.replace('/admin/dashboard');
    } else {
        Alert.alert("Access Denied", "Invalid Admin ID or Secure Key. Try 'admin' / 'admin'.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconContainer}>
            <Feather name="shield" size={48} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>Admin Portal</Text>
        
        <TextInput 
            placeholder="Admin ID"
            style={styles.input}
            placeholderTextColor="#9CA3AF"
            value={adminId}
            onChangeText={setAdminId}
            autoCapitalize="none"
        />
        <TextInput 
            placeholder="Secure Key"
            secureTextEntry
            style={styles.input}
            placeholderTextColor="#9CA3AF"
            value={key}
            onChangeText={setKey}
            autoCapitalize="none"
        />

        <TouchableOpacity 
            style={styles.button}
            onPress={handleLogin}
        >
            <Text style={styles.buttonText}>Access Dashboard</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 24 }}>
            <Text style={{ color: COLORS.gray500 }}>Back to App</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 80,
    height: 80,
    backgroundColor: COLORS.green50,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.gray900,
    marginBottom: 32,
  },
  input: {
    width: '100%',
    backgroundColor: COLORS.gray50,
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    fontSize: 16,
    color: COLORS.gray900,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  button: {
    width: '100%',
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  }
});