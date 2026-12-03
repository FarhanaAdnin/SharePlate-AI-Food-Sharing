import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import FoodCard from '../../components/FoodCard';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

const FILTERS = ["ALL", "VEGETARIAN", "VEGAN", "BAKERY"];

export default function Browse() {
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const { availableItems } = useApp();

  const filteredItems = availableItems.filter(item => {
    const matchesFilter = activeFilter === "ALL" || item.diet.toUpperCase() === activeFilter;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    // Show items that are AVAILABLE or CLAIMED
    const isVisible = item.status === 'AVAILABLE' || item.status === 'CLAIMED';
    return matchesFilter && matchesSearch && isVisible;
  });

  return (
    <SafeAreaView style={styles.container}>
        <View style={styles.headerContainer}>
            <View style={styles.searchRow}>
                <TouchableOpacity style={styles.backButton}>
                    <Feather name="chevron-left" size={24} color="black" />
                </TouchableOpacity>
                <View style={styles.searchBar}>
                    <Feather name="search" size={20} color="#9CA3AF" />
                    <TextInput 
                        placeholder="Search dishes, cafes..."
                        style={styles.searchInput}
                        placeholderTextColor="#9CA3AF"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filtersScroll}>
                {FILTERS.map((filter) => (
                    <TouchableOpacity
                        key={filter}
                        onPress={() => setActiveFilter(filter)}
                        style={[
                            styles.filterChip,
                            activeFilter === filter ? styles.activeFilterChip : styles.inactiveFilterChip
                        ]}
                    >
                        <Text style={[
                            styles.filterText,
                            activeFilter === filter ? styles.activeFilterText : styles.inactiveFilterText
                        ]}>
                            {filter}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        </View>

        <ScrollView 
            contentContainerStyle={styles.resultsContainer} 
            style={styles.resultsScroll}
            showsVerticalScrollIndicator={false}
        >
            <View style={styles.grid}>
                {filteredItems.map((item) => (
                    <View key={item.id} style={styles.gridItem}>
                        <FoodCard item={item} />
                    </View>
                ))}
            </View>
            
            {filteredItems.length === 0 && (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyText}>No available items found.</Text>
                </View>
            )}
        </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  headerContainer: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.gray50,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  searchBar: {
    flex: 1,
    backgroundColor: COLORS.gray50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderRadius: 12,
    height: 48,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    color: COLORS.gray900,
    fontWeight: '500',
  },
  filtersScroll: {
    marginBottom: 24,
  },
  filterChip: {
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 50,
    marginRight: 12,
  },
  activeFilterChip: {
    backgroundColor: COLORS.primary,
  },
  inactiveFilterChip: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  filterText: {
    fontWeight: 'bold',
    fontSize: 12,
  },
  activeFilterText: {
    color: COLORS.white,
  },
  inactiveFilterText: {
    color: COLORS.gray400,
  },
  resultsScroll: {
    paddingHorizontal: 24,
    flex: 1,
  },
  resultsContainer: {
    paddingBottom: 100,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    marginBottom: 24,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    color: COLORS.gray400,
  },
});