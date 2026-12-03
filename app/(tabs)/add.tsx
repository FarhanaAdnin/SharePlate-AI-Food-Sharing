import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert, Image, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

// Reusable Dropdown Component
const Dropdown = ({ label, value, options, onSelect, placeholder, helperText }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={styles.inputGroup}>
      <Text style={styles.label}>{label}</Text>
      <TouchableOpacity 
        style={styles.dropdownButton} 
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.7}
      >
        <Text style={[styles.dropdownText, !value && { color: '#9CA3AF' }]}>
          {value || placeholder}
        </Text>
        <Feather name={isOpen ? "chevron-up" : "chevron-down"} size={20} color={COLORS.gray400} />
      </TouchableOpacity>
      
      {isOpen && (
        <View style={styles.dropdownOptions}>
          {options.map((opt: string, index: number) => (
            <TouchableOpacity 
              key={index}
              style={[
                styles.dropdownOption, 
                index === options.length - 1 && { borderBottomWidth: 0 }
              ]}
              onPress={() => {
                onSelect(opt);
                setIsOpen(false);
              }}
            >
              <Text style={[
                styles.optionText,
                value === opt && { color: COLORS.primary, fontWeight: 'bold' }
              ]}>{opt}</Text>
              {value === opt && <Feather name="check" size={16} color={COLORS.primary} />}
            </TouchableOpacity>
          ))}
        </View>
      )}
      {helperText && <Text style={styles.helperText}>{helperText}</Text>}
    </View>
  );
};

export default function AddListing() {
  const router = useRouter();
  const { addListing, userProfile } = useApp();
  
  const [name, setName] = useState('');
  const [shop, setShop] = useState('');
  const [quantity, setQuantity] = useState(1); // Default to 1
  const [expiry, setExpiry] = useState('');
  const [pickupWindow, setPickupWindow] = useState('');
  const [image, setImage] = useState<string | null>(null);

  const EXPIRY_OPTIONS = [
    'Today 2:00 PM',
    'Today 4:00 PM',
    'Today 6:00 PM',
    'Today 8:00 PM',
    'Today 10:00 PM',
    'Tomorrow 10:00 AM',
    'Tomorrow 2:00 PM',
    'Tomorrow 6:00 PM'
  ];

  const PICKUP_OPTIONS = [
    '9:00 AM - 12:00 PM',
    '12:00 PM - 3:00 PM',
    '3:00 PM - 6:00 PM',
    '6:00 PM - 9:00 PM',
    'Flexible / All Day'
  ];

  const handleImageSelection = async () => {
    if (Platform.OS === 'web') {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    } else {
        Alert.alert(
            "Upload Photo",
            "Choose a method",
            [
                {
                    text: "Take Photo",
                    onPress: async () => {
                        const { status } = await ImagePicker.requestCameraPermissionsAsync();
                        if (status !== 'granted') {
                            Alert.alert('Permission needed', 'Camera permission is required.');
                            return;
                        }
                        
                        const result = await ImagePicker.launchCameraAsync({
                            allowsEditing: true,
                            aspect: [4, 3],
                            quality: 0.8,
                        });

                        if (!result.canceled) {
                            setImage(result.assets[0].uri);
                        }
                    }
                },
                {
                    text: "Choose from Gallery",
                    onPress: async () => {
                        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
                        if (status !== 'granted') {
                            Alert.alert('Permission needed', 'Gallery permission is required.');
                            return;
                        }

                        const result = await ImagePicker.launchImageLibraryAsync({
                            mediaTypes: ImagePicker.MediaTypeOptions.Images,
                            allowsEditing: true,
                            aspect: [4, 3],
                            quality: 0.8,
                        });

                        if (!result.canceled) {
                            setImage(result.assets[0].uri);
                        }
                    }
                },
                { text: "Cancel", style: "cancel" }
            ]
        );
    }
  };

  const handleAdd = () => {
    if(!name || !shop) {
        Alert.alert("Required", "Please provide at least the item name and shop/location.");
        return;
    }
    
    addListing({
        id: Math.random().toString(),
        name,
        shop, // This is the location/shop name
        donorName: userProfile?.name || 'Anonymous Donor', // Use the actual user's name
        price: 'Free',
        image: image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400&auto=format&fit=crop',
        timeLeft: '24H LEFT',
        diet: 'Vegetarian',
        quantity: quantity.toString(),
        expiryDate: expiry || 'Tomorrow',
        pickupWindow: pickupWindow || '9:00 AM - 5:00 PM',
        status: 'AVAILABLE'
    });
    
    // Go back to home
    router.push('/(tabs)/home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>List New Food</Text>
        <Text style={styles.subtitle}>Help reduce waste by sharing surplus food</Text>

        <View style={styles.form}>
            <View style={styles.inputGroup}>
                <Text style={styles.label}>Item Name</Text>
                <TextInput 
                    style={styles.input} 
                    placeholder="e.g. Sourdough Bread" 
                    value={name}
                    onChangeText={setName}
                />
            </View>

            <View style={styles.inputGroup}>
                <Text style={styles.label}>Shop / Location</Text>
                <TextInput 
                    style={styles.input} 
                    placeholder="e.g. The Bakehouse (Putrajaya)"
                    value={shop}
                    onChangeText={setShop}
                />
            </View>

            <View style={styles.row}>
                <View style={{ flex: 1, marginRight: 8 }}>
                    <Text style={styles.label}>Quantity</Text>
                    <View style={styles.quantityContainer}>
                        <TouchableOpacity 
                            style={styles.qtyButton}
                            onPress={() => setQuantity(Math.max(1, quantity - 1))}
                            disabled={quantity <= 1}
                        >
                            <Feather name="minus" size={20} color={quantity <= 1 ? COLORS.gray200 : COLORS.gray900} />
                        </TouchableOpacity>
                        <Text style={styles.qtyText}>{quantity}</Text>
                        <TouchableOpacity 
                            style={styles.qtyButton}
                            onPress={() => setQuantity(quantity + 1)}
                        >
                            <Feather name="plus" size={20} color={COLORS.gray900} />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={{ flex: 1, marginLeft: 8 }}>
                    <Dropdown 
                        label="Expiry Date"
                        value={expiry}
                        options={EXPIRY_OPTIONS}
                        onSelect={setExpiry}
                        placeholder="Select Date"
                    />
                </View>
            </View>

            <Dropdown 
                label="Set Pickup Time Window (Donor Only)"
                value={pickupWindow}
                options={PICKUP_OPTIONS}
                onSelect={setPickupWindow}
                placeholder="Select Time Window"
                helperText="Recipients will see this time and must arrive within it."
            />

            <TouchableOpacity style={styles.uploadArea} onPress={handleImageSelection}>
                {image ? (
                    <Image source={{ uri: image }} style={styles.uploadedImage} resizeMode="cover" />
                ) : (
                    <>
                        <Feather name="camera" size={32} color={COLORS.gray400} />
                        <Text style={styles.uploadText}>Tap to Take Photo or Upload</Text>
                    </>
                )}
            </TouchableOpacity>

            <TouchableOpacity style={styles.button} onPress={handleAdd}>
                <Text style={styles.buttonText}>Publish Listing</Text>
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
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  subtitle: {
    color: COLORS.gray500,
    marginTop: 4,
    marginBottom: 32,
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    gap: 8,
  },
  row: {
      flexDirection: 'row',
      zIndex: 10, // Ensure dropdowns appear above elements below if needed
  },
  label: {
    fontWeight: '600',
    color: COLORS.gray900,
  },
  input: {
    backgroundColor: COLORS.gray50,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
  },
  // Dropdown Styles
  dropdownButton: {
    backgroundColor: COLORS.gray50,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 16,
    color: COLORS.gray900,
  },
  dropdownOptions: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    borderRadius: 12,
    marginTop: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  dropdownOption: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray50,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionText: {
    fontSize: 14,
    color: COLORS.gray900,
  },
  helperText: {
    fontSize: 12,
    color: COLORS.gray500,
  },
  // Quantity Stepper Styles
  quantityContainer: {
    backgroundColor: COLORS.gray50,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    borderRadius: 12,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 56, // Standard height
  },
  qtyButton: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.gray200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  qtyText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  uploadArea: {
    height: 150,
    borderWidth: 2,
    borderColor: COLORS.gray200,
    borderStyle: 'dashed',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.gray50,
    marginBottom: 16,
    overflow: 'hidden',
  },
  uploadedImage: {
      width: '100%',
      height: '100%',
  },
  uploadText: {
    marginTop: 8,
    color: COLORS.gray500,
    fontWeight: '500',
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  }
});