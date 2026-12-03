import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/theme';
import { useApp } from '../../context/AppContext';

export default function Chat() {
  const router = useRouter();
  const { userRole, chatGroups, directChats, joinGroup, userProfile } = useApp();
  const [activeTab, setActiveTab] = useState<'MESSAGES' | 'COMMUNITY'>('MESSAGES');
  const myName = userProfile?.name || 'Guest';

  // Filter chats where I am a participant
  const myDirectChats = directChats.filter(c => c.participants.includes(myName));

  const handleJoin = (groupId: string) => {
      joinGroup(groupId);
  };

  const openChat = (id: string, name: string, type: 'DIRECT' | 'GROUP') => {
      router.push({
          pathname: '/chat-room',
          params: { id, name, type }
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Inbox</Text>
        <TouchableOpacity onPress={() => router.push('/notifications')}>
             <Feather name="bell" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
      </View>

      <View style={styles.tabs}>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'MESSAGES' && styles.activeTab]}
            onPress={() => setActiveTab('MESSAGES')}
          >
              <Text style={[styles.tabText, activeTab === 'MESSAGES' && styles.activeTabText]}>Messages</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.tab, activeTab === 'COMMUNITY' && styles.activeTab]}
            onPress={() => setActiveTab('COMMUNITY')}
          >
              <Text style={[styles.tabText, activeTab === 'COMMUNITY' && styles.activeTabText]}>Community</Text>
          </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 'MESSAGES' ? (
            myDirectChats.length === 0 ? (
                <View style={styles.emptyState}>
                     <Feather name="message-square" size={48} color={COLORS.gray200} />
                     <Text style={styles.emptyText}>No messages yet.</Text>
                </View>
            ) : (
                myDirectChats.map(chat => {
                    const lastMsg = chat.messages[chat.messages.length - 1];
                    // Logic: Find the participant that isn't me. 
                    // If both are me (self-chat), or logic fails, take the first one or default.
                    let partnerName = chat.participants.find(p => p !== myName);
                    
                    if (!partnerName && chat.participants.length > 0) {
                        // Fallback if I am chatting with myself or something is odd
                        partnerName = chat.participants[0];
                    }
                    
                    const displayPartnerName = partnerName || 'Unknown User';
                    const unreadCount = chat.unreadCount[myName] || 0;

                    return (
                        <TouchableOpacity 
                            key={chat.id} 
                            style={styles.chatItem}
                            onPress={() => openChat(chat.id, displayPartnerName, 'DIRECT')}
                        >
                            <View style={styles.avatar}>
                                <Text style={styles.avatarText}>{displayPartnerName.charAt(0).toUpperCase()}</Text>
                            </View>
                            <View style={styles.chatInfo}>
                                <View style={styles.chatHeader}>
                                    <Text style={styles.chatName}>{displayPartnerName}</Text>
                                    <Text style={styles.chatTime}>{chat.lastMessageTime}</Text>
                                </View>
                                <Text style={styles.chatMessage} numberOfLines={1}>
                                    {lastMsg 
                                        ? `${lastMsg.sender === myName ? 'You: ' : ''}${lastMsg.text}`
                                        : 'Start a conversation'
                                    }
                                </Text>
                            </View>
                            {unreadCount > 0 && (
                                <View style={styles.unreadBadge}>
                                    <Text style={styles.unreadText}>{unreadCount}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    );
                })
            )
        ) : (
            <View>
                {/* Donor-Only Create Group Button */}
                {userRole === 'DONOR' && (
                    <TouchableOpacity 
                        style={styles.createGroupBtn}
                        onPress={() => router.push('/create-group')}
                    >
                        <View style={styles.plusIcon}>
                            <Feather name="plus" size={20} color="white" />
                        </View>
                        <View>
                            <Text style={styles.createGroupTitle}>Create New Group</Text>
                            <Text style={styles.createGroupSub}>Build your own community</Text>
                        </View>
                    </TouchableOpacity>
                )}

                {chatGroups.map(group => {
                    const lastGroupMsg = group.messages[group.messages.length - 1];
                    return (
                        <TouchableOpacity 
                            key={group.id} 
                            style={styles.chatItem}
                            onPress={() => group.isMember ? openChat(group.id, group.name, 'GROUP') : null}
                        >
                            <View style={[styles.avatar, styles.commAvatar]}>
                                <Feather name="users" size={20} color={COLORS.primary} />
                            </View>
                            <View style={styles.chatInfo}>
                                <Text style={styles.chatName}>{group.name}</Text>
                                <Text style={styles.chatMessage} numberOfLines={1}>
                                    {group.isMember && lastGroupMsg 
                                        ? `${lastGroupMsg.sender === myName ? 'You' : lastGroupMsg.sender}: ${lastGroupMsg.text}`
                                        : `${group.members} Members • ${group.desc}`
                                    }
                                </Text>
                            </View>
                            
                            {group.isMember ? (
                                <Feather name="chevron-right" size={20} color={COLORS.gray400} />
                            ) : (
                                <TouchableOpacity 
                                    style={styles.joinButton}
                                    onPress={() => handleJoin(group.id)}
                                >
                                    <Text style={styles.joinText}>Join</Text>
                                </TouchableOpacity>
                            )}
                        </TouchableOpacity>
                    );
                })}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 24,
    gap: 16,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: COLORS.gray50,
  },
  activeTab: {
    backgroundColor: COLORS.gray900,
  },
  tabText: {
    color: COLORS.gray500,
    fontWeight: '600',
  },
  activeTabText: {
    color: COLORS.white,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  createGroupBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.indigo500,
      padding: 16,
      borderRadius: 16,
      marginBottom: 24,
      gap: 16,
      shadowColor: COLORS.indigo500,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4
  },
  plusIcon: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: 'rgba(255,255,255,0.2)',
      alignItems: 'center',
      justifyContent: 'center'
  },
  createGroupTitle: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: 16
  },
  createGroupSub: {
      color: 'rgba(255,255,255,0.8)',
      fontSize: 12
  },
  chatItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray50,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: COLORS.indigo200,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  commAvatar: {
    backgroundColor: COLORS.green50,
  },
  avatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.indigo500,
  },
  chatInfo: {
    flex: 1,
  },
  chatHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  chatName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  chatTime: {
    fontSize: 12,
    color: COLORS.gray400,
  },
  chatMessage: {
    color: COLORS.gray500,
    fontSize: 14,
  },
  unreadBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  unreadText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: 'bold',
  },
  emptyState: {
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 40,
      gap: 16
  },
  emptyText: {
      color: COLORS.gray400,
      fontSize: 16
  },
  joinButton: {
      backgroundColor: COLORS.primary,
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20
  },
  joinText: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: 12
  }
});