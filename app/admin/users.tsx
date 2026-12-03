import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme';

interface User {
    id: string;
    name: string;
    email: string;
    role: 'DONOR' | 'RECIPIENT';
    status: 'ACTIVE' | 'BANNED';
}

// Mock Data
const INITIAL_USERS: User[] = [
    { id: '1', name: 'John Doe', email: 'john@example.com', role: 'DONOR', status: 'ACTIVE' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'RECIPIENT', status: 'ACTIVE' },
    { id: '3', name: 'Green Cafe', email: 'contact@greencafe.com', role: 'DONOR', status: 'ACTIVE' },
    { id: '4', name: 'Bad Actor', email: 'spam@spam.com', role: 'RECIPIENT', status: 'BANNED' },
];

export default function ManageUsers() {
    const router = useRouter();
    const [users, setUsers] = useState<User[]>(INITIAL_USERS);
    const [search, setSearch] = useState('');

    const filteredUsers = users.filter(u => 
        u.name.toLowerCase().includes(search.toLowerCase()) || 
        u.email.toLowerCase().includes(search.toLowerCase())
    );

    const handleBan = (id: string, currentStatus: string) => {
        const newStatus = currentStatus === 'ACTIVE' ? 'BANNED' : 'ACTIVE';
        Alert.alert(
            newStatus === 'BANNED' ? "Ban User" : "Unban User",
            `Are you sure you want to ${newStatus === 'BANNED' ? 'ban' : 'activate'} this user?`,
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Confirm", 
                    style: newStatus === 'BANNED' ? 'destructive' : 'default',
                    onPress: () => {
                        setUsers(prev => prev.map(u => u.id === id ? { ...u, status: newStatus as any } : u));
                    }
                }
            ]
        );
    };

    const handleDelete = (id: string) => {
        Alert.alert("Delete User", "This action cannot be undone.", [
            { text: "Cancel", style: "cancel" },
            { text: "Delete", style: 'destructive', onPress: () => setUsers(prev => prev.filter(u => u.id !== id)) }
        ]);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Feather name="arrow-left" size={24} color={COLORS.gray900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>User Management</Text>
                <View style={{ width: 40 }} /> 
            </View>

            <View style={styles.searchContainer}>
                <Feather name="search" size={20} color={COLORS.gray400} />
                <TextInput 
                    style={styles.input} 
                    placeholder="Search users..." 
                    value={search}
                    onChangeText={setSearch}
                />
            </View>

            <FlatList
                data={filteredUsers}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <View style={styles.info}>
                            <View style={styles.row}>
                                <Text style={styles.name}>{item.name}</Text>
                                <View style={[styles.badge, item.role === 'DONOR' ? styles.badgeDonor : styles.badgeRecipient]}>
                                    <Text style={[styles.badgeText, item.role === 'DONOR' ? styles.textDonor : styles.textRecipient]}>
                                        {item.role}
                                    </Text>
                                </View>
                            </View>
                            <Text style={styles.email}>{item.email}</Text>
                            <Text style={[styles.status, { color: item.status === 'ACTIVE' ? COLORS.primary : COLORS.red500 }]}>
                                {item.status}
                            </Text>
                        </View>
                        <View style={styles.actions}>
                            <TouchableOpacity onPress={() => handleBan(item.id, item.status)} style={styles.actionBtn}>
                                <Feather 
                                    name={item.status === 'ACTIVE' ? "slash" : "check-circle"} 
                                    size={20} 
                                    color={item.status === 'ACTIVE' ? COLORS.red500 : COLORS.primary} 
                                />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.actionBtn}>
                                <Feather name="trash-2" size={20} color={COLORS.gray400} />
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />
            
            <TouchableOpacity style={styles.fab} onPress={() => Alert.alert("Add User", "Navigate to add user form")}>
                <Feather name="plus" size={24} color="white" />
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.gray50,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 24,
        paddingVertical: 16,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray100,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.gray50,
        alignItems: 'center',
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.gray900,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        margin: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: COLORS.gray200,
    },
    input: {
        flex: 1,
        marginLeft: 12,
        fontSize: 16,
    },
    list: {
        paddingHorizontal: 16,
    },
    card: {
        backgroundColor: COLORS.white,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    info: {
        flex: 1,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        marginBottom: 4,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.gray900,
    },
    email: {
        color: COLORS.gray500,
        fontSize: 14,
        marginBottom: 4,
    },
    status: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
    },
    badgeDonor: {
        backgroundColor: COLORS.green50,
    },
    badgeRecipient: {
        backgroundColor: COLORS.blue50,
    },
    badgeText: {
        fontSize: 10,
        fontWeight: 'bold',
    },
    textDonor: { color: COLORS.primary },
    textRecipient: { color: COLORS.secondary },
    actions: {
        flexDirection: 'row',
        gap: 16,
    },
    actionBtn: {
        padding: 8,
    },
    fab: {
        position: 'absolute',
        bottom: 32,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    }
});