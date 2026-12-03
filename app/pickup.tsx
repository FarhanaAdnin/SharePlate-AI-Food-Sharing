import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function PickupConfirmation() {
  const router = useRouter();
  const { claimedItems, markAsPickedUp, userProfile } = useApp();

  // Pick up the most recent item that is NOT picked up by me yet.
  // We check the specific claimant entry.
  const activeItem = claimedItems.slice().reverse().find(item => {
      const myClaim = item.claimants?.find(c => c.name === userProfile?.name);
      // Status can be AVAILABLE or CLAIMED (if full), as long as I haven't picked it up.
      // Filter out explicitly 'PICKED_UP' global status if that ever happens (legacy),
      // or check my specific flag.
      const isNotPickedUpByMe = !myClaim?.pickedUp;
      return (item.status === 'AVAILABLE' || item.status === 'CLAIMED') && isNotPickedUpByMe;
  });

  const handleDonePickup = () => {
    if (activeItem) {
        markAsPickedUp(activeItem.id);
        Alert.alert(
            "Pickup Complete!", 
            "The donor has been notified. Would you like to rate your experience?",
            [
                { 
                    text: "No, Thanks", 
                    style: "cancel",
                    onPress: () => router.push('/(tabs)/home') 
                },
                { 
                    text: "Rate & Review", 
                    onPress: () => router.push({
                        pathname: '/reviews',
                        params: { shopName: activeItem.shop }
                    }) 
                }
            ]
        );
    }
  };

  if (!activeItem) {
      return (
          <View style={styles.container}>
             <View style={styles.emptyContainer}>
                <Feather name="check-circle" size={64} color={COLORS.gray200} />
                <Text style={styles.emptyText}>No pending pickups.</Text>
                <TouchableOpacity onPress={() => router.push('/(tabs)/home')} style={styles.homeLink}>
                    <Text style={styles.homeLinkText}>Go Home</Text>
                </TouchableOpacity>
             </View>
          </View>
      );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.pageTitle}>Confirm Pickup</Text>
      
      <View style={styles.card}>
          <View style={styles.cardHeader}>
               <Text style={styles.shopName}>{activeItem.shop}</Text>
               <View style={styles.liveBadge}>
                   <Text style={styles.liveText}>READY FOR PICKUP</Text>
               </View>
          </View>
          
          <Text style={styles.itemName}>{activeItem.name}</Text>
          <Text style={styles.quantity}>{activeItem.quantity || '1 Unit'}</Text>
          
          <View style={styles.divider} />

          <Text style={styles.label}>DONOR'S ASSIGNED TIME</Text>
          <View style={styles.timeBox}>
              <Feather name="clock" size={24} color={COLORS.primary} />
              <Text style={styles.timeText}>{activeItem.pickupWindow || '9:00 AM - 5:00 PM'}</Text>
          </View>
          
          <View style={styles.warningBox}>
             <Feather name="alert-circle" size={16} color={COLORS.secondary} />
             <Text style={styles.note}>
                You cannot change this time. Please ensure you arrive within this window.
             </Text>
          </View>
      </View>

      <Text style={styles.sectionHeader}>Pickup Steps</Text>
      <View style={styles.instructionList}>
          <View style={styles.step}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>1</Text></View>
              <Text style={styles.stepText}>Go to the location</Text>
          </View>
          <View style={styles.step}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>2</Text></View>
              <Text style={styles.stepText}>Show this screen to the donor</Text>
          </View>
          <View style={styles.step}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>3</Text></View>
              <Text style={styles.stepText}>Collect the food</Text>
          </View>
          <View style={styles.step}>
              <View style={styles.stepNum}><Text style={styles.stepNumText}>4</Text></View>
              <Text style={styles.stepText}>Tap "Done Pickup" below</Text>
          </View>
      </View>

      <TouchableOpacity style={styles.confirmButton} onPress={handleDonePickup}>
          <Text style={styles.confirmText}>Done Pickup</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={() => router.back()}>
          <Text style={styles.cancelText}>Back to Details</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: COLORS.white,
    padding: 24,
  },
  pageTitle: {
      fontSize: 28,
      fontWeight: 'bold',
      color: COLORS.gray900,
      marginBottom: 24
  },
  emptyContainer: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 100
  },
  emptyText: {
      marginTop: 16,
      fontSize: 18,
      color: COLORS.gray500
  },
  homeLink: {
      marginTop: 16
  },
  homeLinkText: {
      color: COLORS.primary,
      fontWeight: 'bold'
  },
  card: {
      backgroundColor: COLORS.green50,
      padding: 24,
      borderRadius: 24,
      marginBottom: 32,
  },
  cardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8
  },
  shopName: {
      fontSize: 14,
      color: COLORS.gray500,
      fontWeight: 'bold',
      textTransform: 'uppercase',
  },
  liveBadge: {
      backgroundColor: COLORS.primary,
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: 4
  },
  liveText: {
      color: 'white',
      fontSize: 10,
      fontWeight: 'bold'
  },
  itemName: {
      fontSize: 24,
      fontWeight: 'bold',
      color: COLORS.gray900,
      marginBottom: 4
  },
  quantity: {
      fontSize: 16,
      color: COLORS.gray900,
      fontWeight: '500'
  },
  divider: {
      width: '100%',
      height: 1,
      backgroundColor: 'rgba(0,0,0,0.05)',
      marginVertical: 20
  },
  label: {
      fontSize: 12,
      color: COLORS.gray500,
      marginBottom: 8,
      fontWeight: 'bold',
      letterSpacing: 1
  },
  timeBox: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      backgroundColor: COLORS.white,
      paddingHorizontal: 20,
      paddingVertical: 16,
      borderRadius: 16,
      marginBottom: 16,
      borderWidth: 1,
      borderColor: COLORS.green200
  },
  timeText: {
      fontSize: 20,
      fontWeight: 'bold',
      color: COLORS.primary
  },
  warningBox: {
      flexDirection: 'row',
      gap: 8,
      paddingRight: 16
  },
  note: {
      fontSize: 13,
      color: COLORS.secondary,
      lineHeight: 18,
      flex: 1
  },
  sectionHeader: {
      fontSize: 18,
      fontWeight: 'bold',
      color: COLORS.gray900,
      marginBottom: 16
  },
  instructionList: {
      gap: 16,
      marginBottom: 32
  },
  step: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16
  },
  stepNum: {
      width: 32,
      height: 32,
      borderRadius: 16,
      backgroundColor: COLORS.gray100,
      alignItems: 'center',
      justifyContent: 'center'
  },
  stepNumText: {
      fontWeight: 'bold',
      color: COLORS.gray900
  },
  stepText: {
      fontSize: 16,
      color: COLORS.gray900,
      fontWeight: '500'
  },
  confirmButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
  },
  confirmText: {
    color: COLORS.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  cancelButton: {
      alignItems: 'center',
      padding: 12
  },
  cancelText: {
      color: COLORS.gray500,
      fontWeight: '600'
  }
});