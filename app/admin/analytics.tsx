import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../../constants/theme';

const BarChart = ({ data }: { data: number[] }) => {
    const max = Math.max(...data);
    return (
        <View style={styles.chartContainer}>
            {data.map((value, index) => (
                <View key={index} style={styles.barWrapper}>
                    <View style={[styles.bar, { height: (value / max) * 100, backgroundColor: COLORS.primary }]} />
                    <Text style={styles.barLabel}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</Text>
                </View>
            ))}
        </View>
    );
};

export default function SystemAnalytics() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                    <Feather name="arrow-left" size={24} color={COLORS.gray900} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>System Analytics</Text>
                <View style={{ width: 40 }} /> 
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Weekly Donations</Text>
                    <View style={styles.card}>
                        <BarChart data={[12, 19, 15, 25, 32, 20, 18]} />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>User Growth</Text>
                    <View style={styles.statsRow}>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>+12%</Text>
                            <Text style={styles.statLabel}>New Donors</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Text style={styles.statValue}>+24%</Text>
                            <Text style={styles.statLabel}>New Recipients</Text>
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Recent Activity Log</Text>
                    {[1,2,3].map(i => (
                        <View key={i} style={styles.logItem}>
                            <Text style={styles.logText}>User #{100+i} claimed "Sourdough Bread"</Text>
                            <Text style={styles.logTime}>2h ago</Text>
                        </View>
                    ))}
                </View>
            </ScrollView>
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
    content: {
        padding: 24,
        paddingBottom: 50,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.gray900,
        marginBottom: 16,
    },
    card: {
        backgroundColor: COLORS.white,
        padding: 24,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    chartContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 150,
    },
    barWrapper: {
        alignItems: 'center',
        width: 20,
        height: '100%',
        justifyContent: 'flex-end',
    },
    bar: {
        width: 12,
        borderRadius: 6,
        marginBottom: 8,
    },
    barLabel: {
        fontSize: 12,
        color: COLORS.gray500,
    },
    statsRow: {
        flexDirection: 'row',
        gap: 16,
    },
    statCard: {
        flex: 1,
        backgroundColor: COLORS.white,
        padding: 20,
        borderRadius: 16,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        color: COLORS.primary,
        marginBottom: 4,
    },
    statLabel: {
        color: COLORS.gray500,
        fontSize: 12,
    },
    logItem: {
        padding: 16,
        backgroundColor: COLORS.white,
        marginBottom: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    logText: {
        color: COLORS.gray900,
        fontSize: 14,
    },
    logTime: {
        color: COLORS.gray400,
        fontSize: 12,
    },
});