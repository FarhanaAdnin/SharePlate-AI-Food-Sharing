import React from 'react';
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet, Alert } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { COLORS } from '../../constants/theme';

export default function ManageListings() {
    const { availableItems, removeListing } = useApp();

    const handleDelete = (id: string, name: string) => {
        Alert.alert(
            "Remove Listing", 
            `Are you sure you want to remove "${name}" by admin force?`,
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Remove", 
                    style: 'destructive', 
                    onPress: () => removeListing(id) 
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.subText}>Oversee and moderate all community food listings.</Text>
            </View>

            <FlatList
                data={availableItems}
                keyExtractor={item => item.id}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Image source={{ uri: item.image }} style={styles.image} />
                        <View style={styles.info}>
                            <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                            <Text style={styles.shop}>{item.shop}</Text>
                            <View style={styles.meta}>
                                <Text style={styles.status}>{item.status}</Text>
                                <Text style={styles.dot}>•</Text>
                                <Text style={styles.expiry}>{item.expiryDate || 'No expiry'}</Text>
                            </View>
                        </View>
                        <TouchableOpacity 
                            style={styles.deleteBtn}
                            onPress={() => handleDelete(item.id, item.name)}
                        >
                            <Feather name="trash-2" size={20} color={COLORS.red500} />
                        </TouchableOpacity>
                    </View>
                )}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>No active listings found.</Text>
                    </View>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.gray50,
    },
    header: {
        padding: 24,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray200,
    },
    subText: {
        color: COLORS.gray500,
        fontSize: 14,
    },
    list: {
        padding: 16,
    },
    card: {
        flexDirection: 'row',
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: 12,
        marginBottom: 12,
        alignItems: 'center',
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 8,
        marginRight: 12,
        backgroundColor: COLORS.gray200,
    },
    info: {
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: COLORS.gray900,
        marginBottom: 4,
    },
    shop: {
        fontSize: 12,
        color: COLORS.gray500,
        fontWeight: '600',
        textTransform: 'uppercase',
    },
    meta: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    status: {
        fontSize: 10,
        fontWeight: 'bold',
        color: COLORS.primary,
        backgroundColor: COLORS.green50,
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
    },
    dot: {
        marginHorizontal: 6,
        color: COLORS.gray400,
    },
    expiry: {
        fontSize: 12,
        color: COLORS.gray400,
    },
    deleteBtn: {
        padding: 12,
    },
    empty: {
        alignItems: 'center',
        marginTop: 50,
    },
    emptyText: {
        color: COLORS.gray500,
    }
});