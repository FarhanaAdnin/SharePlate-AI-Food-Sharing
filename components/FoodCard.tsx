import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { FoodItem } from '../constants/data';
import { COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';

interface FoodCardProps {
    item: FoodItem;
    hideClaimButton?: boolean;
}

export default function FoodCard({ item, hideClaimButton = false }: FoodCardProps) {
    const router = useRouter();
    const { userRole } = useApp();

    const handlePress = () => {
        router.push({
            pathname: '/food-details/[id]',
            params: { id: item.id }
        });
    };

    return (
        <TouchableOpacity 
            style={styles.container} 
            activeOpacity={0.9} 
            onPress={handlePress}
        >
            <View style={styles.imageContainer}>
                <Image 
                    source={{ uri: item.image }} 
                    style={styles.image}
                    resizeMode="cover"
                />
                <View style={styles.timeLeftBadge}>
                    <Text style={styles.timeLeftText}>{item.timeLeft}</Text>
                </View>
                
                <View style={styles.infoBadge}>
                     <Text style={styles.priceText}>{item.price}</Text>
                </View>
            </View>
            
            <View style={styles.detailsRow}>
                <View style={{flex: 1}}>
                    <Text style={styles.name}>{item.name}</Text>
                    <Text style={styles.shop}>{item.shop}</Text>
                </View>

                {/* Status Indicator instead of direct claim action on card for cleaner UI */}
                {!hideClaimButton && (
                    <View style={[
                        styles.arrowButton, 
                        (item.status === 'CLAIMED' || item.status === 'PAUSED') && styles.claimedButton
                    ]}>
                        {item.status === 'PAUSED' ? (
                             <Text style={styles.claimedText}>Unavailable</Text>
                        ) : item.status === 'CLAIMED' ? (
                             <Text style={styles.claimedText}>Sold Out</Text>
                        ) : (
                            <Text style={styles.arrowText}>→</Text>
                        )}
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
    backgroundColor: COLORS.white,
    borderRadius: 24,
  },
  imageContainer: {
    position: 'relative',
    borderRadius: 24,
    overflow: 'hidden',
    height: 200,
    width: '100%',
    marginBottom: 12,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  timeLeftBadge: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 100,
  },
  timeLeftText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  infoBadge: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    backgroundColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 16,
  },
  dietText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 10,
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  priceText: {
    color: COLORS.gray900,
    fontWeight: 'bold',
    fontSize: 12,
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 4,
    minHeight: 40,
  },
  name: {
    color: COLORS.gray900,
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  shop: {
    color: COLORS.gray400,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  arrowButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.gray50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  claimedButton: {
      backgroundColor: '#FEF3C7',
      width: 'auto',
      height: 32,
      paddingHorizontal: 12,
      borderRadius: 16,
  },
  arrowText: {
    color: COLORS.gray900,
    fontWeight: 'bold',
    fontSize: 16,
  },
  claimedText: {
      color: '#D97706',
      fontSize: 10,
      fontWeight: '800',
      textTransform: 'uppercase'
  },
  disabledArrow: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: COLORS.gray400
  }
});