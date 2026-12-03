import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather, Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useApp } from '../../context/AppContext';
import FoodCard from '../../components/FoodCard';
import { COLORS } from '../../constants/theme';

export default function Home() {
  const router = useRouter();
  const { availableItems, userRole, userProfile } = useApp();

  const displayName = userProfile?.name || (userRole === 'DONOR' ? 'Donor Partner' : 'Guest');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeLabel}>Welcome,</Text>
            <Text style={styles.username}>{displayName}</Text>
          </View>
          <TouchableOpacity style={styles.bellButton}>
            <Feather name="bell" size={20} color="black" />
          </TouchableOpacity>
        </View>

        {/* Find Free Food Card */}
        <View style={styles.findFoodCard}>
          <View style={styles.findFoodContent}>
             <Text style={styles.findFoodTitle}>{userRole === 'DONOR' ? 'Share Surplus Food' : 'Find Free Food'}</Text>
             <Text style={styles.findFoodSubtitle}>{availableItems.length} FRESH ITEMS NEARBY</Text>
             
             <TouchableOpacity 
                onPress={() => router.push(userRole === 'DONOR' ? '/(tabs)/add' : '/(tabs)/browse')}
                style={styles.discoverButton}
             >
                <Text style={styles.discoverButtonText}>{userRole === 'DONOR' ? 'Start Listing' : 'Start Discovering'}</Text>
             </TouchableOpacity>
          </View>
          
          <View style={styles.mapIconContainer}>
            <Feather name={userRole === 'DONOR' ? "gift" : "map-pin"} size={24} color={COLORS.primary} />
          </View>
        </View>

        {/* AI Selection Card - Only for recipients */}
        {userRole === 'RECIPIENT' && (
          <View>
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>AI Selection</Text>
                <View style={styles.indicator} />
            </View>

            <TouchableOpacity 
              style={styles.aiCard}
              onPress={() => router.push('/(tabs)/ai')}
            >
              <View style={styles.aiIconContainer}>
                <Ionicons name="sparkles" size={24} color="white" />
              </View>
              <View style={styles.aiTextContainer}>
                <Text style={styles.aiLabel}>Recommended for you</Text>
                <Text style={styles.aiDescription}>
                  Tap to see your personalized food matches!
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        )}

        {/* Recent Listings / Browse Available Foods */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
             {userRole === 'RECIPIENT' ? 'Browse Available Foods' : 'Recent Listings'}
          </Text>
          <TouchableOpacity onPress={() => router.push('/(tabs)/browse')}>
             <Text style={styles.viewAll}>VIEW ALL</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.listingsContainer}>
           {availableItems.slice(0, 4).map((item) => (
             <View key={item.id} style={styles.listingItem}>
                 <FoodCard item={item} />
             </View>
           ))}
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 100,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeLabel: {
    color: COLORS.gray500,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  bellButton: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.gray50,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.gray100,
  },
  findFoodCard: {
    backgroundColor: COLORS.green50,
    padding: 24,
    borderRadius: 24,
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden',
  },
  findFoodContent: {
    flex: 1,
    zIndex: 10,
  },
  findFoodTitle: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 18,
    marginBottom: 4,
  },
  findFoodSubtitle: {
    color: 'rgba(46, 125, 88, 0.7)',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  discoverButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  discoverButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 14,
  },
  mapIconContainer: {
    width: 64,
    height: 64,
    backgroundColor: COLORS.green200,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  indicator: {
    backgroundColor: COLORS.blue200,
    width: 32,
    height: 4,
    borderRadius: 2,
  },
  aiCard: {
    backgroundColor: COLORS.indigo500,
    padding: 20,
    borderRadius: 24,
    marginBottom: 32,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: COLORS.indigo200,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 8,
  },
  aiIconContainer: {
    width: 56,
    height: 56,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  aiTextContainer: {
    flex: 1,
  },
  aiLabel: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  aiDescription: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
    lineHeight: 20,
  },
  viewAll: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 12,
  },
  listingsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  listingItem: {
    width: '48%',
    marginBottom: 16,
  },
});