import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme';
import { db } from '../../services/firebase';
import { collection, addDoc } from 'firebase/firestore';

export default function SignUp() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'DONOR' | 'RECIPIENT' | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!selectedRole) {
      Alert.alert("Required", "Please select a role (Donor or Recipient)");
      return;
    }
    if (!name || !email || !password || !phone || !location) {
      Alert.alert("Required", "Please fill in all fields");
      return;
    }

    // Save to Firestore
    if (db) {
        try {
            await addDoc(collection(db, 'users'), {
                name,
                email: email.toLowerCase(),
                phone,
                location,
                role: selectedRole,
                createdAt: new Date().toISOString()
            });
        } catch (e) {
            console.log("Error saving user to DB:", e);
        }
    }

    // Redirect to Sign In page
    Alert.alert(
      "Success", 
      "Account created successfully! Please log in to continue.",
      [
        { 
          text: "OK", 
          onPress: () => router.replace({
            pathname: '/(auth)/sign-in',
            params: {
              registeredEmail: email,
              registeredName: name,
              registeredRole: selectedRole,
              registeredPhone: phone,
              registeredLocation: location
            }
          }) 
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="black" />
        </TouchableOpacity>

        <Text style={styles.title}>Join the Community</Text>
        <Text style={styles.subText}>How would you like to participate?</Text>

        {/* Role Selection */}
        <View style={styles.roleContainer}>
          <TouchableOpacity 
            style={[
              styles.roleCard, 
              selectedRole === 'DONOR' && styles.roleCardActive
            ]}
            onPress={() => setSelectedRole('DONOR')}
          >
            <View style={[
              styles.roleIcon,
              selectedRole === 'DONOR' && styles.roleIconActive
            ]}>
              <Feather name="heart" size={24} color={selectedRole === 'DONOR' ? COLORS.primary : COLORS.gray400} />
            </View>
            <Text style={[styles.roleTitle, selectedRole === 'DONOR' && styles.textActive]}>DONOR</Text>
            <Text style={[styles.roleDesc, selectedRole === 'DONOR' && styles.textActive]}>GIVING BACK</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[
              styles.roleCard, 
              selectedRole === 'RECIPIENT' && styles.roleCardActive
            ]}
            onPress={() => setSelectedRole('RECIPIENT')}
          >
            <View style={[
              styles.roleIcon,
              selectedRole === 'RECIPIENT' && styles.roleIconActive
            ]}>
               <Feather name="shopping-bag" size={24} color={selectedRole === 'RECIPIENT' ? COLORS.primary : COLORS.gray400} />
            </View>
            <Text style={[styles.roleTitle, selectedRole === 'RECIPIENT' && styles.textActive]}>RECIPIENT</Text>
            <Text style={[styles.roleDesc, selectedRole === 'RECIPIENT' && styles.textActive]}>FINDING FOOD</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.form}>
          <View>
            <Text style={styles.label}>Name</Text>
            <TextInput
              placeholder="Jane Doe"
              style={styles.input}
              placeholderTextColor="#9CA3AF"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              placeholder="jane@example.com"
              style={styles.input}
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          <View>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              placeholder="+60 12-345 6789"
              style={styles.input}
              placeholderTextColor="#9CA3AF"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>

          <View>
            <Text style={styles.label}>Location</Text>
            <TextInput
              placeholder="City, District"
              style={styles.input}
              placeholderTextColor="#9CA3AF"
              value={location}
              onChangeText={setLocation}
            />
          </View>

          <View>
            <Text style={styles.label}>Password</Text>
            <View style={styles.passwordContainer}>
              <TextInput
                placeholder="Min 8 characters"
                secureTextEntry={!showPassword}
                style={[styles.input, { paddingRight: 48 }]}
                placeholderTextColor="#9CA3AF"
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity 
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Feather name={showPassword ? "eye" : "eye-off"} size={20} color="#9CA3AF" />
              </TouchableOpacity>
            </View>
          </View>

          <TouchableOpacity 
            onPress={handleRegister}
            style={styles.registerButton}
          >
            <Text style={styles.registerButtonText}>Create Account</Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/(auth)/sign-in')}>
              <Text style={styles.signInText}>Sign In</Text>
            </TouchableOpacity>
          </View>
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
    paddingBottom: 40,
  },
  backButton: {
    marginBottom: 16,
    width: 40,
    height: 40,
    backgroundColor: COLORS.gray100,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: COLORS.gray900,
    marginBottom: 8,
  },
  subText: {
    color: COLORS.gray500,
    fontSize: 16,
    marginBottom: 32,
  },
  roleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 32,
    gap: 16,
  },
  roleCard: {
    flex: 1,
    backgroundColor: COLORS.gray50,
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  roleCardActive: {
    backgroundColor: COLORS.green50,
    borderColor: COLORS.primary,
  },
  roleIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  roleIconActive: {
    backgroundColor: COLORS.primary,
  },
  roleIconActiveIcon: {
    color: COLORS.white,
  },
  roleTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: COLORS.gray400,
    textTransform: 'uppercase',
    marginBottom: 4,
    letterSpacing: 1,
  },
  roleDesc: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.gray400,
    textTransform: 'uppercase',
  },
  textActive: {
    color: COLORS.primary,
  },
  form: {
    gap: 20,
  },
  label: {
    color: COLORS.gray900,
    fontWeight: '700',
    marginBottom: 8,
    fontSize: 16,
  },
  input: {
    width: '100%',
    backgroundColor: COLORS.gray50,
    borderColor: COLORS.gray100,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 16,
    color: COLORS.gray900,
    fontSize: 16,
  },
  passwordContainer: {
    position: 'relative',
  },
  eyeIcon: {
    position: 'absolute',
    right: 16,
    top: 16,
  },
  registerButton: {
    width: '100%',
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  registerButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 18,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 16,
  },
  footerText: {
    color: COLORS.gray500,
  },
  signInText: {
    color: COLORS.primary,
    fontWeight: 'bold',
  },
});
