import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function EditListing() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { availableItems, updateListing, removeListing } = useApp();
  
  const item = availableItems.find(i => i.id === id);
  
  const [quantity, setQuantity] = useState('');
  const [expiry, setExpiry] = useState('');
  const [pickupWindow, setPickupWindow] = useState('');
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
      if(item) {
          setQuantity(item.quantity || '');
          setExpiry(item.expiryDate || '');
          setPickupWindow(item.pickupWindow || '');
          setIsPaused(item.status === 'PAUSED');
      }
  }, [item]);

  if (!item) return null;

  const handleSave = () => {
      updateListing(item.id, {
          quantity,
          expiryDate: expiry,
          pickupWindow,
          status: isPaused ? 'PAUSED' : 'AVAILABLE'
      });
      Alert.alert("Success", "Listing updated.");
      router.back();
  };

  const handleDelete = () => {
      Alert.alert("Confirm Delete", "This will permanently remove the listing.", [
          { text: "Cancel" },
          { text: "Delete", style: 'destructive', onPress: () => {
              removeListing(item.id);
              router.push('/(tabs)/home'); // Force go home as item details won't exist
          }}
      ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.header}>Edit Listing Details</Text>
        <Text style={styles.subHeader}>{item.name}</Text>

        <View style={styles.form}>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Quantity</Text>
                <TextInput 
                    style={styles.input} 
                    value={quantity}
                    onChangeText={setQuantity}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Expiry Date</Text>
                <TextInput 
                    style={styles.input} 
                    value={expiry}
                    onChangeText={setExpiry}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Pickup Time Window</Text>
                <TextInput 
                    style={styles.input} 
                    value={pickupWindow}
                    onChangeText={setPickupWindow}
                />
                <Text style={styles.helper}>Update the time recipients can collect.</Text>
            </View>

            {/* Status Toggles */}
            <View style={styles.statusSection}>
                <Text style={styles.label}>Listing Status</Text>
                <TouchableOpacity 
                    style={[styles.statusButton, isPaused && styles.statusPaused]}
                    onPress={() => setIsPaused(!isPaused)}
                >
                    <Feather name={isPaused ? "pause-circle" : "play-circle"} size={20} color={isPaused ? "white" : COLORS.primary} />
                    <Text style={[styles.statusButtonText, isPaused && { color: 'white' }]}>
                        {isPaused ? "Paused (Hidden)" : "Active (Visible)"}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <Text style={styles.deleteText}>Delete Listing</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  scrollContent: {
    padding: 24,
  },
  header: {
      fontSize: 24,
      fontWeight: 'bold',
      color: COLORS.gray900
  },
  subHeader: {
      fontSize: 16,
      color: COLORS.gray500,
      marginBottom: 32
  },
  form: {
      gap: 20,
      marginBottom: 32
  },
  inputGroup: {
      gap: 8
  },
  label: {
      fontWeight: '600',
      color: COLORS.gray900
  },
  input: {
      backgroundColor: COLORS.gray50,
      borderWidth: 1,
      borderColor: COLORS.gray200,
      borderRadius: 12,
      padding: 16,
      fontSize: 16
  },
  helper: {
      fontSize: 12,
      color: COLORS.gray500
  },
  statusSection: {
      gap: 8,
      marginTop: 8
  },
  statusButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 16,
      borderRadius: 12,
      backgroundColor: COLORS.green50,
      borderWidth: 1,
      borderColor: COLORS.primary,
      gap: 8
  },
  statusPaused: {
      backgroundColor: COLORS.gray500,
      borderColor: COLORS.gray500
  },
  statusButtonText: {
      color: COLORS.primary,
      fontWeight: 'bold',
      fontSize: 16
  },
  saveButton: {
      backgroundColor: COLORS.primary,
      padding: 18,
      borderRadius: 16,
      alignItems: 'center',
      marginBottom: 16
  },
  saveButtonText: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: 16
  },
  deleteButton: {
      alignItems: 'center',
      padding: 16
  },
  deleteText: {
      color: COLORS.red500,
      fontWeight: 'bold'
  }
});