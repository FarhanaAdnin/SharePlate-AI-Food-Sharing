import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function Notifications() {
  const router = useRouter();
  const { notifications } = useApp();

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {notifications.length === 0 ? (
            <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>No new notifications</Text>
            </View>
        ) : (
            notifications.map((note) => (
                <View key={note.id} style={styles.item}>
                    <View style={[styles.icon, { 
                        backgroundColor: note.type === 'success' ? COLORS.green50 : COLORS.blue50 
                    }]}>
                        <Feather 
                            name={note.type === 'success' ? 'check-circle' : 'info'} 
                            size={20} 
                            color={note.type === 'success' ? COLORS.primary : COLORS.secondary} 
                        />
                    </View>
                    <View style={styles.content}>
                        <Text style={styles.title}>{note.title}</Text>
                        <Text style={styles.message}>{note.message}</Text>
                        <Text style={styles.date}>{note.date}</Text>
                    </View>
                </View>
            ))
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
  },
  item: {
    flexDirection: 'row',
    marginBottom: 24,
    backgroundColor: COLORS.white,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.gray900,
    marginBottom: 4,
  },
  message: {
    fontSize: 14,
    color: COLORS.gray500,
    marginBottom: 8,
    lineHeight: 20,
  },
  date: {
    fontSize: 12,
    color: COLORS.gray400,
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    color: COLORS.gray500,
  }
});
