import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Alert, TextInput } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function GroupMembers() {
  const router = useRouter();
  const { id, name } = useLocalSearchParams();
  const { chatGroups, allUsers, addMemberToGroup, removeMemberFromGroup, userProfile, deleteChatGroup, leaveGroup } = useApp();
  const [activeTab, setActiveTab] = useState<'MEMBERS' | 'ADD'>('MEMBERS');
  const [searchQuery, setSearchQuery] = useState('');

  const group = chatGroups.find(g => g.id === id);
  const myName = userProfile?.name;

  if (!group) return null;

  // Filter for "Add Members" tab: Users not already in the group
  const availableUsers = allUsers.filter(u => 
      !group.memberList.includes(u.name) && 
      u.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRemove = (userName: string) => {
      Alert.alert(
          "Remove Member",
          `Are you sure you want to remove ${userName} from the group?`,
          [
              { text: "Cancel", style: "cancel" },
              { 
                  text: "Remove", 
                  style: 'destructive',
                  onPress: () => removeMemberFromGroup(group.id, userName)
              }
          ]
      );
  };

  const handleAdd = (userName: string) => {
      addMemberToGroup(group.id, userName);
      Alert.alert("Success", `${userName} has been added to the group.`);
  };

  const handleLeaveOrDelete = () => {
    if (group.isOwner) {
        Alert.alert(
            "Delete Group",
            "Are you sure you want to delete this group? This action cannot be undone and will remove it for all members.",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Delete", 
                    style: 'destructive',
                    onPress: () => {
                        deleteChatGroup(group.id);
                        // Navigate back to the chat tab, resetting the stack to avoid errors
                        router.replace('/(tabs)/chat');
                    }
                }
            ]
        );
    } else {
        Alert.alert(
            "Leave Group",
            "Are you sure you want to leave this group?",
            [
                { text: "Cancel", style: "cancel" },
                { 
                    text: "Leave", 
                    style: 'destructive',
                    onPress: () => {
                        leaveGroup(group.id);
                        // Navigate back to the chat tab
                        router.replace('/(tabs)/chat');
                    }
                }
            ]
        );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
            <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
                <Feather name="x" size={24} color={COLORS.gray900} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Manage Members</Text>
            <View style={{width: 24}} /> 
        </View>
        <Text style={styles.groupName}>{name}</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity 
            style={[styles.tab, activeTab === 'MEMBERS' && styles.activeTab]}
            onPress={() => setActiveTab('MEMBERS')}
        >
            <Text style={[styles.tabText, activeTab === 'MEMBERS' && styles.activeTabText]}>
                Current Members ({group.memberList.length})
            </Text>
        </TouchableOpacity>
        <TouchableOpacity 
            style={[styles.tab, activeTab === 'ADD' && styles.activeTab]}
            onPress={() => setActiveTab('ADD')}
        >
            <Text style={[styles.tabText, activeTab === 'ADD' && styles.activeTabText]}>
                Add Members
            </Text>
        </TouchableOpacity>
      </View>

      <View style={{flex: 1}}>
      {activeTab === 'MEMBERS' ? (
          <FlatList 
            data={group.memberList}
            keyExtractor={(item) => item}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
                <View style={styles.userRow}>
                    <View style={styles.userInfo}>
                        <View style={styles.avatar}>
                            <Text style={styles.avatarText}>{item.charAt(0)}</Text>
                        </View>
                        <Text style={styles.userName}>
                            {item} {item === myName ? '(You)' : ''}
                        </Text>
                    </View>
                    {item !== myName && (
                        <TouchableOpacity 
                            style={styles.actionBtn} 
                            onPress={() => handleRemove(item)}
                        >
                            <Feather name="user-minus" size={20} color={COLORS.red500} />
                        </TouchableOpacity>
                    )}
                </View>
            )}
          />
      ) : (
          <View style={{flex: 1}}>
              <View style={styles.searchBar}>
                  <Feather name="search" size={20} color={COLORS.gray400} />
                  <TextInput 
                      style={styles.searchInput}
                      placeholder="Search users..."
                      value={searchQuery}
                      onChangeText={setSearchQuery}
                  />
              </View>
              <FlatList 
                data={availableUsers}
                keyExtractor={(item) => item.name}
                contentContainerStyle={styles.list}
                renderItem={({ item }) => (
                    <View style={styles.userRow}>
                        <View style={styles.userInfo}>
                             <View style={[styles.avatar, styles.addAvatar]}>
                                <Text style={[styles.avatarText, {color: COLORS.primary}]}>{item.name.charAt(0)}</Text>
                            </View>
                            <View>
                                <Text style={styles.userName}>{item.name}</Text>
                                <Text style={styles.userRole}>{item.role}</Text>
                            </View>
                        </View>
                        <TouchableOpacity 
                            style={[styles.actionBtn, styles.addBtn]} 
                            onPress={() => handleAdd(item.name)}
                        >
                            <Feather name="user-plus" size={20} color="white" />
                        </TouchableOpacity>
                    </View>
                )}
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyText}>No users found.</Text>
                    </View>
                }
              />
          </View>
      )}
      </View>

      <View style={styles.footer}>
          <TouchableOpacity 
              style={styles.dangerButton}
              onPress={handleLeaveOrDelete}
          >
              <Feather name={group.isOwner ? "trash-2" : "log-out"} size={20} color="white" />
              <Text style={styles.dangerButtonText}>
                  {group.isOwner ? "Delete Group" : "Leave Group"}
              </Text>
          </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  header: {
    padding: 24,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  headerTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 8
  },
  headerTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: COLORS.gray500,
      textTransform: 'uppercase'
  },
  closeButton: {
      padding: 4
  },
  groupName: {
      fontSize: 24,
      fontWeight: 'bold',
      color: COLORS.gray900,
      textAlign: 'center'
  },
  tabs: {
      flexDirection: 'row',
      padding: 16,
      gap: 16,
      backgroundColor: COLORS.gray50
  },
  tab: {
      flex: 1,
      paddingVertical: 12,
      alignItems: 'center',
      borderRadius: 12,
  },
  activeTab: {
      backgroundColor: COLORS.white,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2
  },
  tabText: {
      color: COLORS.gray500,
      fontWeight: '600'
  },
  activeTabText: {
      color: COLORS.primary,
      fontWeight: 'bold'
  },
  list: {
      padding: 24
  },
  userRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.gray50
  },
  userInfo: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12
  },
  avatar: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: COLORS.gray100,
      alignItems: 'center',
      justifyContent: 'center'
  },
  addAvatar: {
      backgroundColor: COLORS.green50
  },
  avatarText: {
      fontWeight: 'bold',
      fontSize: 16,
      color: COLORS.gray500
  },
  userName: {
      fontSize: 16,
      fontWeight: '600',
      color: COLORS.gray900
  },
  userRole: {
      fontSize: 12,
      color: COLORS.gray400,
      fontWeight: '500'
  },
  actionBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      backgroundColor: COLORS.red50,
      alignItems: 'center',
      justifyContent: 'center'
  },
  addBtn: {
      backgroundColor: COLORS.primary
  },
  searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.gray50,
      margin: 16,
      paddingHorizontal: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: COLORS.gray200
  },
  searchInput: {
      flex: 1,
      paddingVertical: 12,
      marginLeft: 12,
      fontSize: 16
  },
  empty: {
      alignItems: 'center',
      marginTop: 40
  },
  emptyText: {
      color: COLORS.gray400
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
    backgroundColor: COLORS.white
  },
  dangerButton: {
    backgroundColor: COLORS.red500,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 16,
    gap: 8,
    shadowColor: COLORS.red500,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4
  },
  dangerButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  }
});