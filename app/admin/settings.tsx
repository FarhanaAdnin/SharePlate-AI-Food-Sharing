import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { COLORS } from '../../constants/theme';
import { Feather } from '@expo/vector-icons';

const SettingItem = ({ label, value, onValueChange, description }: any) => (
    <View style={styles.item}>
        <View style={styles.textContainer}>
            <Text style={styles.label}>{label}</Text>
            {description && <Text style={styles.description}>{description}</Text>}
        </View>
        <Switch 
            value={value} 
            onValueChange={onValueChange}
            trackColor={{ false: COLORS.gray200, true: COLORS.primary }}
        />
    </View>
);

export default function AISettings() {
    const [aiMatching, setAiMatching] = useState(true);
    const [autoApprove, setAutoApprove] = useState(false);
    const [notifications, setNotifications] = useState(true);
    const [radius, setRadius] = useState('5');
    const [threshold, setThreshold] = useState('0.85');

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.content}>
            <View style={styles.section}>
                <Text style={styles.sectionHeader}>AI Model Parameters</Text>
                
                <SettingItem 
                    label="Enable Smart Matching" 
                    description="Use AI to recommend food to nearby recipients based on preferences."
                    value={aiMatching} 
                    onValueChange={setAiMatching} 
                />

                <View style={styles.inputRow}>
                    <Text style={styles.inputLabel}>Matching Confidence Threshold</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput 
                            style={styles.input} 
                            value={threshold} 
                            onChangeText={setThreshold}
                            keyboardType="numeric"
                        />
                        <Text style={styles.unit}>%</Text>
                    </View>
                </View>

                 <View style={styles.inputRow}>
                    <Text style={styles.inputLabel}>Max Matching Radius</Text>
                    <View style={styles.inputWrapper}>
                        <TextInput 
                            style={styles.input} 
                            value={radius} 
                            onChangeText={setRadius}
                            keyboardType="numeric"
                        />
                        <Text style={styles.unit}>km</Text>
                    </View>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionHeader}>Moderation & System</Text>
                
                <SettingItem 
                    label="Auto-Approve Listings" 
                    description="Automatically approve listings from trusted donors without review."
                    value={autoApprove} 
                    onValueChange={setAutoApprove} 
                />

                <SettingItem 
                    label="System Notifications" 
                    description="Send alerts for high-priority events."
                    value={notifications} 
                    onValueChange={setNotifications} 
                />
            </View>

            <TouchableOpacity style={styles.saveBtn}>
                <Feather name="save" size={20} color="white" />
                <Text style={styles.saveText}>Update Configuration</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.gray50,
    },
    content: {
        padding: 24,
    },
    section: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    sectionHeader: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.gray900,
        marginBottom: 20,
    },
    item: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    textContainer: {
        flex: 1,
        paddingRight: 16,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: COLORS.gray900,
        marginBottom: 4,
    },
    description: {
        fontSize: 13,
        color: COLORS.gray500,
        lineHeight: 18,
    },
    inputRow: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.gray900,
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.gray50,
        borderWidth: 1,
        borderColor: COLORS.gray200,
        borderRadius: 12,
        paddingHorizontal: 16,
    },
    input: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 16,
        color: COLORS.gray900,
    },
    unit: {
        color: COLORS.gray500,
        fontWeight: 'bold',
    },
    saveBtn: {
        backgroundColor: COLORS.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18,
        borderRadius: 16,
        gap: 8,
    },
    saveText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    }
});