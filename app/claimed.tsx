import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../constants/theme';
import FoodCard from '../components/FoodCard';
import { useApp } from '../context/AppContext';
import { Feather } from '@expo/vector-icons';

export default function ClaimedFood() {
  const { claimedItems } = useApp();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {claimedItems.length === 0 ? (
            <View style={styles.emptyState}>
                <View style={styles.iconContainer}>
                    <Feather name="shopping-bag" size={48} color={COLORS.gray400} />
                </View>
                <Text style={styles.emptyText}>You haven't claimed any food yet.</Text>
            </View>
        ) : (
            <View style={styles.grid}>
                {claimedItems.map((item, index) => (
                    <View key={`${item.id}-${index}`} style={styles.gridItem}>
                        <FoodCard item={item} hideClaimButton={true} />
                    </View>
                ))}
            </View>
        )}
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
    flexGrow: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '100%',
    marginBottom: 24,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 100,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.gray50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  emptyText: {
    color: COLORS.gray500,
    fontSize: 16,
    fontWeight: '500',
  }
});
