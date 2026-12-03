import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Feather, Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Reviews() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const shopName = params.shopName as string;
  
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');

  const handleSubmit = () => {
    if (rating === 0) {
        Alert.alert("Rating Required", "Please tap a star to rate.");
        return;
    }
    // Logic to save review would go here
    Alert.alert("Thank you!", "Your review helps keep our community safe and trusted.", [
        { text: "Done", onPress: () => router.push('/(tabs)/home') }
    ]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
          <TouchableOpacity onPress={() => router.push('/(tabs)/home')} style={styles.closeButton}>
              <Feather name="x" size={24} color={COLORS.gray500} />
          </TouchableOpacity>

          <Text style={styles.title}>Rate your experience</Text>
          <Text style={styles.subtitle}>
              How was your interaction with {shopName || 'the donor'}?
          </Text>

          <View style={styles.stars}>
              {[1, 2, 3, 4, 5].map(star => (
                  <TouchableOpacity key={star} onPress={() => setRating(star)}>
                      <Ionicons 
                        name={star <= rating ? "star" : "star-outline"} 
                        size={48} 
                        color={star <= rating ? "#F59E0B" : COLORS.gray200} 
                        style={{ marginHorizontal: 4 }}
                      />
                  </TouchableOpacity>
              ))}
          </View>
          
          <Text style={styles.ratingText}>
              {rating === 1 && "Poor"}
              {rating === 2 && "Fair"}
              {rating === 3 && "Good"}
              {rating === 4 && "Very Good"}
              {rating === 5 && "Excellent"}
              {rating === 0 && "Select a rating"}
          </Text>

          <Text style={styles.label}>Write a review (optional)</Text>
          <TextInput 
            style={styles.input}
            multiline
            numberOfLines={4}
            placeholder="Tell us about the food quality and pickup experience..."
            placeholderTextColor={COLORS.gray400}
            textAlignVertical="top"
            value={review}
            onChangeText={setReview}
          />

          <TouchableOpacity style={styles.button} onPress={handleSubmit}>
              <Text style={styles.buttonText}>Submit Review</Text>
          </TouchableOpacity>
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
  },
  closeButton: {
      alignSelf: 'flex-end',
      padding: 8,
      marginBottom: 8
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.gray900,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    color: COLORS.gray500,
    marginBottom: 40,
    fontSize: 16
  },
  stars: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
  },
  ratingText: {
      textAlign: 'center',
      fontSize: 18,
      fontWeight: '600',
      color: COLORS.primary,
      marginBottom: 40,
      height: 24
  },
  label: {
    fontWeight: '600',
    color: COLORS.gray900,
    marginBottom: 12,
    fontSize: 16
  },
  input: {
    backgroundColor: COLORS.gray50,
    borderRadius: 16,
    padding: 16,
    height: 140,
    marginBottom: 32,
    fontSize: 16,
    color: COLORS.gray900
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  }
});