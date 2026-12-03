import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme';

const AdminCard = ({ title, count, icon, color }: any) => (
    <View style={styles.card}>
        <View style={[styles.iconBox, { backgroundColor: color + '20' }]}>
            <Feather name={icon} size={24} color={color} />
        </View>
        <Text style={styles.cardCount}>{count}</Text>
        <Text style={styles.cardTitle}>{title}</Text>
    </View>
);

export default function AdminDashboard() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
            <Text style={styles.title}>Admin Dashboard</Text>
            <TouchableOpacity onPress={() => router.replace('/(auth)/sign-in')}>
                <Text style={styles.logout}>Logout</Text>
            </TouchableOpacity>
        </View>

        <View style={styles.grid}>
            <AdminCard title="Total Users" count="1,240" icon="users" color="#2E7D58" />
            <AdminCard title="Active Listings" count="85" icon="shopping-bag" color="#5C6BC0" />
            <AdminCard title="Claims Today" count="32" icon="check-circle" color="#F59E0B" />
            <AdminCard title="Reports" count="3" icon="alert-triangle" color="#EF4444" />
        </View>

        <Text style={styles.sectionTitle}>Management</Text>
        
        <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => router.push('/admin/users')}
        >
            <Feather name="users" size={20} color={COLORS.gray500} />
            <Text style={styles.menuText}>User Management</Text>
            <Feather name="chevron-right" size={20} color={COLORS.gray400} />
        </TouchableOpacity>

        <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => router.push('/admin/listings')}
        >
            <Feather name="list" size={20} color={COLORS.gray500} />
            <Text style={styles.menuText}>Food Listings</Text>
            <Feather name="chevron-right" size={20} color={COLORS.gray400} />
        </TouchableOpacity>

        <TouchableOpacity 
            style={styles.menuItem}
            onPress={() => router.push('/admin/analytics')}
        >
            <Feather name="bar-chart-2" size={20} color={COLORS.gray500} />
            <Text style={styles.menuText}>System Analytics</Text>
            <Feather name="chevron-right" size={20} color={COLORS.gray400} />
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.gray50,
  },
  scrollContent: {
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  logout: {
    color: COLORS.red500,
    fontWeight: 'bold',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginBottom: 32,
  },
  card: {
    width: '47%',
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  cardCount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  cardTitle: {
    color: COLORS.gray500,
    fontSize: 12,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray900,
    marginBottom: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  menuText: {
    flex: 1,
    marginLeft: 16,
    fontWeight: '600',
    color: COLORS.gray900,
  },
});