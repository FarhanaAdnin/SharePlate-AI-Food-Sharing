import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';
import { db } from '../../services/firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';

export default function SignIn() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { setUserRole, setUserProfile } = useApp();
  const [showPassword, setShowPassword] = useState(false);
  
  // Form State
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Pre-fill email if coming from successful registration
  useEffect(() => {
    if (params.registeredEmail) {
        setEmail(params.registeredEmail as string);
    }
  }, [params]);

  const handleLogin = async () => {
    // Admin Login Check (Shortcut)
    if (email.toLowerCase() === 'admin' && password === 'admin') {
        setUserRole('ADMIN');
        setUserProfile({ name: 'System Admin', email: 'admin@shareplate.com' });
        router.replace('/admin/dashboard');
        return;
    }

    // 1. Check Firestore for Registered User
    if (db) {
        try {
            const q = query(collection(db, 'users'), where("email", "==", email.toLowerCase()));
            const querySnapshot = await getDocs(q);

            if (!querySnapshot.empty) {
                const userData = querySnapshot.docs[0].data();
                setUserRole(userData.role as 'DONOR' | 'RECIPIENT');
                setUserProfile({
                    name: userData.name,
                    email: userData.email,
                    phone: userData.phone || '',
                    location: userData.location || '',
                    bio: userData.bio,
                    avatar: userData.avatar
                });
                router.replace('/(tabs)/home');
                return;
            }
        } catch (e) {
            console.log("Login DB check error:", e);
        }
    }

    // 2. Fallback: If logging in with the email used during registration (Local Params)
    if (params.registeredEmail && email.toLowerCase() === (params.registeredEmail as string).toLowerCase()) {
         setUserRole(params.registeredRole as 'DONOR' | 'RECIPIENT');
         setUserProfile({ 
             name: params.registeredName as string, 
             email: params.registeredEmail as string,
             phone: params.registeredPhone as string,
             location: params.registeredLocation as string
         });
         router.replace('/(tabs)/home');
         return;
    } 
    
    // If no user found and not admin
    Alert.alert("Login Failed", "Invalid email or password. Please check your credentials or sign up.");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Feather name="chevron-left" size={24} color="black" />
        </TouchableOpacity>

        <View style={styles.header}>
          <Text style={styles.welcomeText}>Welcome Back</Text>
          <Text style={styles.waveEmoji}>👋</Text>
        </View>
        <Text style={styles.subText}>Sign in to your account</Text>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email or Username</Text>
            <TextInput
              placeholder="Your email"
              style={styles.input}
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                placeholder="Your password"
                secureTextEntry={!showPassword}
                style={[styles.input, { paddingRight: 48 }]}
                placeholderTextColor="#9CA3AF"
                value={password}
                onChangeText={setPassword}
                autoCapitalize="none"
              />
              <TouchableOpacity 
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Feather name={showPassword ? "eye" : "eye-off"} size={20} color="#9CA3AF" />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity onPress={() => router.push('/(auth)/forgot-password')}>
            <Text style={styles.forgotPassword}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            onPress={handleLogin}
            style={styles.loginButton}
          >
            <Text style={styles.loginButtonText}>Login</Text>
          </TouchableOpacity>
          
          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/sign-up')}>
              <Text style={styles.signUpText}>Sign Up</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
             style={styles.adminLink}
             onPress={() => router.push('/admin/login')}
          >
              <Feather name="shield" size={14} color={COLORS.gray400} />
              <Text style={styles.adminLinkText}>Admin Portal Access</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 24,
  },
  scrollContent: {
    flexGrow: 1,
  },
  backButton: {
    marginBottom: 24,
    width: 40,
    height: 40,
    backgroundColor: COLORS.gray100,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  welcomeText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.gray900,
    marginRight: 8,
  },
  waveEmoji: {
    fontSize: 30,
  },
  subText: {
    color: COLORS.gray500,
    fontSize: 16,
    marginBottom: 32,
  },
  form: {
    gap: 24,
  },
  inputGroup: {
    marginBottom: 0,
  },
  label: {
    color: COLORS.gray900,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    width: '100%',
    backgroundColor: COLORS.gray50,
    borderColor: COLORS.gray100,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: COLORS.gray900,
  },
  passwordContainer: {
    position: 'relative',
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    top: 14,
  },
  forgotPassword: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  loginButton: {
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 16,
  },
  loginButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: COLORS.gray500,
  },
  signUpText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  adminLink: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      marginTop: 24,
      padding: 12,
  },
  adminLinkText: {
      color: COLORS.gray400,
      fontSize: 12,
      fontWeight: '600'
  }
});