import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useApp } from '../context/AppContext';
import { COLORS } from '../constants/theme';
import FoodCard from '../components/FoodCard';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';

export default function DonationHistory() {
  const { donationHistory } = useApp();
  const router = useRouter();

  return (
    <View style={styles.container}>
      {donationHistory.length === 0 ? (
          <View style={styles.empty}>
              <Feather name="list" size={48} color={COLORS.gray400} />
              <Text style={styles.emptyText}>You haven't listed any items yet.</Text>
          </View>
      ) : (
          <FlatList
            data={donationHistory}
            keyExtractor={item => item.id}
            contentContainerStyle={{ padding: 24 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
                <View style={styles.itemContainer}>
                    <FoodCard item={item} hideClaimButton={true} />
                    
                    <View style={styles.statusRow}>
                        <View style={[
                            styles.statusBadge, 
                            item.status === 'CLAIMED' ? styles.claimedBadge : 
                            item.status === 'PICKED_UP' ? styles.pickedUpBadge :
                            item.status === 'AVAILABLE' ? styles.activeBadge : styles.pausedBadge
                        ]}>
                            <Feather 
                                name={
                                    item.status === 'CLAIMED' ? 'user-check' :
                                    item.status === 'PICKED_UP' ? 'check-circle' :
                                    item.status === 'AVAILABLE' ? 'eye' : 'pause-circle'
                                } 
                                size={14} 
                                color="white" 
                            />
                            <Text style={styles.statusText}>
                                {item.status === 'AVAILABLE' ? 'ACTIVE' : item.status.replace('_', ' ')}
                            </Text>
                        </View>
                        
                        {item.status === 'CLAIMED' && (
                            <View style={styles.matchAlert}>
                                <Feather name="zap" size={14} color={COLORS.secondary} />
                                <Text style={styles.matchText}>Match Found!</Text>
                            </View>
                        )}
                    </View>
                    
                    <TouchableOpacity 
                        style={styles.manageLink}
                        onPress={() => router.push({ pathname: '/food-details/[id]', params: { id: item.id } })}
                    >
                        <Text style={styles.manageText}>
                            {item.status === 'CLAIMED' ? 'View Recipient & Pickup' : 'Manage Listing'}
                        </Text>
                        <Feather name="arrow-right" size={16} color={COLORS.gray500} />
                    </TouchableOpacity>
                </View>
            )}
          />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16
  },
  emptyText: {
    color: COLORS.gray500,
    fontSize: 16
  },
  itemContainer: {
      marginBottom: 32,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.gray50,
      paddingBottom: 24
  },
  statusRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginTop: 12,
      marginBottom: 12
  },
  statusBadge: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      gap: 6
  },
  activeBadge: {
      backgroundColor: COLORS.primary
  },
  claimedBadge: {
      backgroundColor: COLORS.secondary
  },
  pausedBadge: {
      backgroundColor: COLORS.gray400
  },
  pickedUpBadge: {
      backgroundColor: COLORS.gray900
  },
  statusText: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: 12
  },
  matchAlert: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      backgroundColor: COLORS.blue50,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: COLORS.blue200
  },
  matchText: {
      color: COLORS.secondary,
      fontWeight: 'bold',
      fontSize: 12
  },
  manageLink: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingVertical: 12,
      paddingHorizontal: 16,
      backgroundColor: COLORS.gray50,
      borderRadius: 12
  },
  manageText: {
      color: COLORS.gray900,
      fontWeight: '600'
  }
});