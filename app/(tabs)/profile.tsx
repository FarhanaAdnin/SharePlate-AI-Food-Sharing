import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

const MenuItem = ({ icon, label, onPress }: { icon: any, label: string, onPress?: () => void }) => (
    <TouchableOpacity onPress={onPress} style={styles.menuItem}>
        <View style={styles.menuItemLeft}>
            <Feather name={icon} size={20} color="#9CA3AF" />
            <Text style={styles.menuItemLabel}>{label}</Text>
        </View>
        <Feather name="chevron-right" size={20} color="#E5E7EB" />
    </TouchableOpacity>
);

export default function Profile() {
  const router = useRouter();
  const { userRole, claimedItems, donationHistory, userProfile, logout } = useApp();

  const displayName = userProfile?.name || "Guest User";
  const displayEmail = userProfile?.email || "guest@shareplate.com";
  const initial = displayName.charAt(0).toUpperCase();

  // Determine stats based on role
  const statCount = userRole === 'DONOR' ? donationHistory.length : claimedItems.length;
  const statLabel = userRole === 'DONOR' ? 'Donated' : 'Claimed';

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <View style={styles.header}>
            <View style={styles.avatarContainer}>
                {userProfile?.avatar ? (
                    <Image 
                        source={{ uri: userProfile.avatar }} 
                        style={styles.avatarImage} 
                        resizeMode="cover"
                    />
                ) : (
                    <Text style={styles.avatarText}>{initial}</Text>
                )}
                <View style={styles.badge}>
                     <Feather name="shopping-cart" size={14} color="black" />
                </View>
            </View>
            <Text style={styles.name}>{displayName}</Text>
            <Text style={styles.email}>{displayEmail}</Text>
            
            {userProfile?.bio && (
                <Text style={styles.bio}>{userProfile.bio}</Text>
            )}

            <TouchableOpacity 
                style={styles.editButton}
                onPress={() => router.push('/edit-profile')}
            >
                <Text style={styles.editButtonText}>Edit Profile</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.roleTag}>
                <Text style={styles.roleText}>{userRole ? userRole : 'MEMBER'}</Text>
            </TouchableOpacity>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
            <View style={styles.statCardGreen}>
                <Text style={styles.statValueGreen}>{statCount}</Text>
                <Text style={styles.statLabelGreen}>{statLabel}</Text>
            </View>
            <View style={styles.statCardBlue}>
                <Text style={styles.statValueBlue}>4.5</Text>
                <Text style={styles.statLabelBlue}>CO2 KG</Text>
            </View>
        </View>

        {/* Menu */}
        <View style={styles.menuSection}>
            <Text style={styles.menuTitle}>Activity</Text>
            <View style={styles.menuContainer}>
                 <MenuItem 
                    icon="edit" 
                    label="Edit Profile" 
                    onPress={() => router.push('/edit-profile')}
                />
                {userRole === 'RECIPIENT' && (
                    <MenuItem 
                        icon="shopping-bag" 
                        label="Claimed Food" 
                        onPress={() => router.push('/claimed')}
                    />
                )}
                {userRole === 'DONOR' && (
                    <MenuItem 
                        icon="list" 
                        label="Donation History" 
                        onPress={() => router.push('/donation-history')}
                    />
                )}
                <MenuItem 
                    icon="bell" 
                    label="Notifications" 
                    onPress={() => router.push('/notifications')}
                />
                <MenuItem icon="shield" label="Security & Privacy" />
                <MenuItem icon="settings" label="Preferences" />
            </View>
        </View>

        <TouchableOpacity 
            onPress={() => {
                logout();
                router.replace('/(auth)/sign-in');
            }}
            style={styles.logoutButton}
        >
            <Feather name="log-out" size={18} color="#EF4444" />
            <Text style={styles.logoutText}>Secure Logout</Text>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 100,
  },
  header: {
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 32,
  },
  avatarContainer: {
    width: 128,
    height: 128,
    borderRadius: 64,
    backgroundColor: COLORS.green50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: 'rgba(46, 125, 88, 0.2)',
    marginBottom: 16,
    position: 'relative',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  avatarText: {
    color: COLORS.primary,
    fontSize: 48,
    fontWeight: 'bold',
  },
  badge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: COLORS.white,
    padding: 8,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  email: {
    color: COLORS.gray400,
    fontSize: 14,
    marginBottom: 8,
  },
  bio: {
    color: COLORS.gray500,
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 8,
    paddingHorizontal: 24,
  },
  editButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  editButtonText: {
      color: COLORS.primary,
      fontWeight: '600',
      fontSize: 14,
  },
  roleTag: {
    marginTop: 12,
    backgroundColor: COLORS.green50,
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
  },
  roleText: {
    color: COLORS.primary,
    fontWeight: 'bold',
    fontSize: 12,
    letterSpacing: 1,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  statCardGreen: {
    flex: 1,
    backgroundColor: COLORS.green50,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  statValueGreen: {
    color: COLORS.primary,
    fontSize: 30,
    fontWeight: 'bold',
  },
  statLabelGreen: {
    color: 'rgba(46, 125, 88, 0.6)',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginTop: 4,
  },
  statCardBlue: {
    flex: 1,
    backgroundColor: COLORS.blue50,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  statValueBlue: {
    color: COLORS.indigo500,
    fontSize: 30,
    fontWeight: 'bold',
  },
  statLabelBlue: {
    color: COLORS.indigo200,
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    marginTop: 4,
  },
  menuSection: {
    marginBottom: 32,
  },
  menuTitle: {
    color: COLORS.gray400,
    fontWeight: 'bold',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
  },
  menuContainer: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray50,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemLabel: {
    marginLeft: 16,
    color: COLORS.gray900,
    fontWeight: 'bold',
    fontSize: 16,
  },
  logoutButton: {
    width: '100%',
    backgroundColor: COLORS.red50,
    paddingVertical: 16,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
  },
  logoutText: {
    color: COLORS.red500,
    fontWeight: 'bold',
    fontSize: 14,
    marginLeft: 8,
    textTransform: 'uppercase',
  },
});