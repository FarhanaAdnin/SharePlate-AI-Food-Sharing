import React, { useMemo } from 'react';
import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

export default function FoodDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const { availableItems, userRole, addToClaimed, startDirectChat, userProfile } = useApp();
  
  const item = availableItems.find(i => i.id === id);

  // Check if current user has claimed this item
  const isClaimedByMe = useMemo(() => {
      if (!item || !userProfile?.name) return false;
      // Check claimants array (if available)
      if (item.claimants?.some(c => c.name === userProfile.name)) return true;
      // Check legacy single claimant
      if (item.claimedBy?.name === userProfile.name) return true;
      return false;
  }, [item, userProfile]);

  if (!item) {
    return (
        <View style={styles.errorContainer}>
            <Text>Item not found</Text>
            <TouchableOpacity onPress={() => router.back()}>
                <Text style={styles.link}>Go Back</Text>
            </TouchableOpacity>
        </View>
    );
  }

  const handleClaim = () => {
    addToClaimed(item);
    Alert.alert(
        "Claim Successful!", 
        `This item has been reserved for you. Please pick it up between ${item.pickupWindow || '9 AM - 5 PM'}.`,
        [
            { text: "View Pickup Details", onPress: () => router.push('/pickup') }
        ]
    );
  };

  const handleManage = () => {
    router.push({
        pathname: '/edit-listing',
        params: { id: item.id }
    });
  };

  const goToChatWithRecipient = (recipientName: string) => {
      const chatId = startDirectChat(recipientName);
      router.push({
          pathname: '/chat-room',
          params: { id: chatId, name: recipientName, type: 'DIRECT' }
      });
  };

  const handleStartChat = () => {
      // For Recipient viewing Donor
      const chatPartnerName = item.donorName || item.shop;
      const chatId = startDirectChat(chatPartnerName);
      router.push({
          pathname: '/chat-room',
          params: { id: chatId, name: chatPartnerName, type: 'DIRECT' }
      });
  };

  const claimants = item.claimants || (item.claimedBy ? [item.claimedBy] : []);
  
  // Calculate availability based strictly on quantity
  // Default to 1 if available but no quantity specified (legacy support)
  const quantityNum = parseInt(item.quantity || (item.status === 'AVAILABLE' ? '1' : '0'));
  
  // Available if quantity > 0 and NOT manually paused by donor.
  // We ignore 'CLAIMED' status for availability check because 'CLAIMED' just means quantity reached 0 in the new logic,
  // but we want to rely on the number for robust display.
  const isAvailable = quantityNum > 0 && item.status !== 'PAUSED';
  
  // Status check for Banner display
  const isFullyClaimed = quantityNum <= 0 && item.status !== 'PAUSED';
  const isPaused = item.status === 'PAUSED';

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={{ uri: item.image }} style={styles.image} resizeMode="cover" />
        
        {/* Status Banner - Visible to all users if not Available */}
        {(item.status !== 'AVAILABLE' || isFullyClaimed) && (
            <View style={[styles.statusBanner, isFullyClaimed ? styles.statusClaimed : styles.statusPaused]}>
                <Text style={styles.statusText}>
                    {isPaused ? 'UNAVAILABLE - LISTING PAUSED' : isFullyClaimed ? 'SOLD OUT - AWAITING PICKUP' : `STATUS: ${item.status}`}
                </Text>
            </View>
        )}
        
        <View style={styles.content}>
            <View style={styles.headerRow}>
                <View style={styles.badges}>
                    <View style={[styles.badge, styles.timeBadge]}>
                        <Feather name="clock" size={12} color={COLORS.gray500} />
                        <Text style={[styles.badgeText, {marginLeft: 4}]}>{item.timeLeft}</Text>
                    </View>
                </View>
                <Text style={styles.price}>{item.price}</Text>
            </View>

            <Text style={styles.title}>{item.name}</Text>
            
            <View style={styles.shopRow}>
                <View>
                    <Text style={styles.shopLabel}>DONOR / LOCATION</Text>
                    <Text style={styles.shop}>{item.shop}</Text>
                </View>
                {userRole === 'RECIPIENT' && (
                    <TouchableOpacity style={styles.chatButtonSmall} onPress={handleStartChat}>
                        <Feather name="message-circle" size={16} color={COLORS.primary} />
                        <Text style={styles.chatButtonText}>Chat with {item.donorName || 'Donor'}</Text>
                    </TouchableOpacity>
                )}
            </View>

            {/* DONOR VIEW: List of Claimants */}
            {userRole === 'DONOR' && claimants.length > 0 && (
                <View style={styles.matchSection}>
                    <View style={styles.matchHeader}>
                        <Feather name="users" size={16} color={COLORS.primary} />
                        <Text style={styles.matchTitle}>Claimed By ({claimants.length})</Text>
                    </View>
                    
                    {claimants.map((claimant, index) => (
                         <View key={index} style={styles.matchCard}>
                            <View style={styles.matchContent}>
                                <Image source={{ uri: claimant.avatar }} style={styles.matchAvatar} />
                                <View style={{flex: 1}}>
                                    <Text style={styles.matchName}>{claimant.name}</Text>
                                    <Text style={styles.matchSub}>Claimed at {claimant.claimedAt}</Text>
                                    {claimant.pickedUp && (
                                        <Text style={{fontSize: 10, color: COLORS.primary, fontWeight: 'bold'}}>PICKED UP</Text>
                                    )}
                                </View>
                                <TouchableOpacity style={styles.chatBtn} onPress={() => goToChatWithRecipient(claimant.name)}>
                                    <Feather name="message-circle" size={20} color={COLORS.primary} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}

                    <View style={styles.matchFooter}>
                         <Text style={styles.matchFooterText}>Wait for recipients to confirm pickup.</Text>
                    </View>
                </View>
            )}

            <View style={styles.divider} />

            <View style={styles.detailsGrid}>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Quantity Remaining</Text>
                    <Text style={styles.detailValue}>{item.quantity || '0'}</Text>
                </View>
                <View style={styles.detailItem}>
                    <Text style={styles.detailLabel}>Expiry</Text>
                    <Text style={styles.detailValue}>{item.expiryDate || 'N/A'}</Text>
                </View>
            </View>

            <Text style={styles.sectionTitle}>Pickup Window</Text>
            <View style={styles.pickupBox}>
                <Feather name="clock" size={20} color={COLORS.primary} />
                <Text style={styles.pickupText}>{item.pickupWindow || 'Not specified by donor'}</Text>
            </View>
            <Text style={styles.pickupNote}>
                {userRole === 'DONOR' 
                    ? "You set this time. Recipients must arrive within this window." 
                    : "Strictly adhere to this time window set by the donor. You cannot reschedule."}
            </Text>

            <View style={styles.divider} />

            <Text style={styles.sectionTitle}>Location</Text>
            <View style={styles.locationRow}>
                <View style={styles.mapIcon}>
                    <Feather name="map-pin" size={24} color={COLORS.primary} />
                </View>
                <View>
                    <Text style={styles.locationName}>{item.shop}</Text>
                    <Text style={styles.locationAddress}>123 Green Street, Food District</Text>
                </View>
            </View>
        </View>
      </ScrollView>

      {/* Footer Action Button */}
      <View style={styles.footer}>
          {userRole === 'RECIPIENT' ? (
             isPaused ? (
                <TouchableOpacity style={[styles.actionButton, { backgroundColor: COLORS.gray200 }]} disabled>
                    <Text style={[styles.actionButtonText, { color: COLORS.gray500 }]}>Unavailable</Text>
                </TouchableOpacity>
             ) : isClaimedByMe ? (
                 <TouchableOpacity style={styles.actionButton} onPress={() => router.push('/pickup')}>
                    <Text style={styles.actionButtonText}>Go to Pickup Page</Text>
                 </TouchableOpacity>
             ) : isAvailable ? (
                <TouchableOpacity style={styles.actionButton} onPress={handleClaim}>
                    <Text style={styles.actionButtonText}>Claim This Item</Text>
                </TouchableOpacity>
             ) : (
                <TouchableOpacity style={[styles.actionButton, { backgroundColor: COLORS.gray200 }]} disabled>
                    <Text style={[styles.actionButtonText, { color: COLORS.gray500 }]}>Sold Out</Text>
                </TouchableOpacity>
             )
          ) : userRole === 'DONOR' ? (
             <TouchableOpacity style={[styles.actionButton, styles.manageButton]} onPress={handleManage}>
                 <Text style={styles.actionButtonText}>Manage Listing</Text>
             </TouchableOpacity>
          ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  errorContainer: {
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center'
  },
  link: {
      color: COLORS.primary,
      marginTop: 10,
      fontWeight: 'bold'
  },
  scrollContent: {
    paddingBottom: 100,
  },
  image: {
    width: '100%',
    height: 300,
  },
  statusBanner: {
      backgroundColor: COLORS.gray900,
      padding: 12,
      alignItems: 'center',
      justifyContent: 'center'
  },
  statusClaimed: {
      backgroundColor: COLORS.secondary
  },
  statusPaused: {
      backgroundColor: '#F59E0B'
  },
  statusText: {
      color: 'white',
      fontWeight: 'bold',
      letterSpacing: 1,
      textAlign: 'center'
  },
  content: {
    padding: 24,
    marginTop: -24,
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  badges: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    backgroundColor: COLORS.green50,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeBadge: {
    backgroundColor: COLORS.gray100,
  },
  badgeText: {
    color: COLORS.gray900,
    fontSize: 12,
    fontWeight: 'bold',
  },
  price: {
    fontSize: 20,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.gray900,
    marginBottom: 4,
  },
  shopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  shopLabel: {
    fontSize: 10,
    color: COLORS.gray400,
    fontWeight: 'bold',
    marginBottom: 2
  },
  shop: {
    fontSize: 16,
    color: COLORS.gray900,
    fontWeight: 'bold',
  },
  chatButtonSmall: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.green50,
      paddingHorizontal: 12,
      paddingVertical: 8,
      borderRadius: 12,
      gap: 6,
      borderWidth: 1,
      borderColor: COLORS.primary
  },
  chatButtonText: {
      fontSize: 12,
      color: COLORS.primary,
      fontWeight: 'bold'
  },
  
  // Match/Claimants Section
  matchSection: {
      marginTop: 8,
      gap: 8
  },
  matchHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
      marginBottom: 4
  },
  matchTitle: {
      color: COLORS.primary,
      fontWeight: 'bold',
      fontSize: 14,
      textTransform: 'uppercase',
      letterSpacing: 1
  },
  matchCard: {
      backgroundColor: COLORS.white,
      borderRadius: 16,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: COLORS.gray100,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2
  },
  matchContent: {
      flexDirection: 'row',
      alignItems: 'center',
      padding: 12,
      gap: 12,
  },
  matchAvatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: COLORS.gray100
  },
  matchName: {
      fontSize: 16,
      fontWeight: 'bold',
      color: COLORS.gray900
  },
  matchSub: {
      fontSize: 12,
      color: COLORS.gray500
  },
  chatBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: COLORS.green50,
      alignItems: 'center',
      justifyContent: 'center'
  },
  matchFooter: {
      padding: 8,
      backgroundColor: COLORS.green50,
      borderRadius: 8,
      marginTop: 4
  },
  matchFooterText: {
      fontSize: 12,
      color: COLORS.primary,
      textAlign: 'center',
      fontWeight: '600'
  },

  divider: {
    height: 1,
    backgroundColor: COLORS.gray100,
    marginVertical: 24,
  },
  detailsGrid: {
      flexDirection: 'row',
      marginBottom: 24
  },
  detailItem: {
      flex: 1,
  },
  detailLabel: {
      fontSize: 12,
      color: COLORS.gray500,
      marginBottom: 4
  },
  detailValue: {
      fontSize: 16,
      fontWeight: 'bold',
      color: COLORS.gray900
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray900,
    marginBottom: 12,
  },
  pickupBox: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.green50,
      padding: 16,
      borderRadius: 12,
      gap: 12
  },
  pickupText: {
      fontSize: 16,
      fontWeight: 'bold',
      color: COLORS.primary
  },
  pickupNote: {
      fontSize: 12,
      color: COLORS.gray500,
      marginTop: 8,
      fontStyle: 'italic'
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  mapIcon: {
    width: 48,
    height: 48,
    backgroundColor: COLORS.green50,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  locationAddress: {
    color: COLORS.gray500,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 24,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
  },
  actionButton: {
    backgroundColor: COLORS.primary,
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  manageButton: {
      backgroundColor: COLORS.gray900,
  },
  actionButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
});