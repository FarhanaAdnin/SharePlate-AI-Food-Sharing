import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function ChatRoom() {
  const router = useRouter();
  const { id, name, type } = useLocalSearchParams();
  const { userRole, directChats, chatGroups, sendMessage, userProfile, markChatAsRead } = useApp();
  
  const [input, setInput] = useState('');
  const flatListRef = useRef<FlatList>(null);

  // Determine current chat messages based on ID and Type
  const chatData = type === 'GROUP' 
      ? chatGroups.find(g => g.id === id) 
      : directChats.find(c => c.id === id);
      
  const messages = chatData ? chatData.messages : [];
  const myName = userProfile?.name || 'Guest';

  // Mark as read when opening or receiving new messages
  useEffect(() => {
      if (type === 'DIRECT') {
          markChatAsRead(id as string);
      }
  }, [id, messages.length]);

  // Scroll to bottom when messages change
  useEffect(() => {
      if (messages.length > 0) {
        setTimeout(() => {
            flatListRef.current?.scrollToEnd({ animated: true });
        }, 100);
      }
  }, [messages]);

  const handleSend = () => {
      if(!input.trim()) return;
      sendMessage(id as string, input, type as 'DIRECT' | 'GROUP');
      setInput('');
  };

  const handleManageGroup = () => {
      // Navigate to the member management screen
      router.push({
          pathname: '/group-members',
          params: { id, name }
      });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
              <Feather name="arrow-left" size={24} color="black" />
          </TouchableOpacity>
          <View style={{alignItems: 'center'}}>
              <Text style={styles.headerTitle}>{name}</Text>
              <Text style={styles.headerSub}>{type === 'GROUP' ? 'Community Group' : 'Direct Message'}</Text>
          </View>
          
          {type === 'GROUP' && userRole === 'DONOR' ? (
              <TouchableOpacity onPress={handleManageGroup}>
                  <Feather name="settings" size={24} color={COLORS.primary} />
              </TouchableOpacity>
          ) : (
              <View style={{ width: 24 }} />
          )}
      </View>

      <KeyboardAvoidingView 
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
      >
          <FlatList
            ref={flatListRef}
            data={messages}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item }) => (
                <View style={[
                    styles.bubble, 
                    item.sender === myName ? styles.bubbleMe : styles.bubbleThem
                ]}>
                    <Text style={[
                        styles.text,
                        item.sender === myName ? styles.textMe : styles.textThem
                    ]}>{item.text}</Text>
                    
                    {item.sender !== myName && type === 'GROUP' && (
                         <Text style={styles.senderName}>{item.sender}</Text>
                    )}
                </View>
            )}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          />

          <View style={styles.inputArea}>
              <TextInput 
                style={styles.input} 
                placeholder="Type a message..."
                value={input}
                onChangeText={setInput}
                placeholderTextColor={COLORS.gray400}
                returnKeyType="send"
                onSubmitEditing={handleSend}
              />
              <TouchableOpacity onPress={handleSend} style={styles.sendButton}>
                  <Feather name="send" size={20} color="white" />
              </TouchableOpacity>
          </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
  },
  keyboardContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
    backgroundColor: COLORS.white,
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.gray900,
  },
  headerSub: {
      fontSize: 12,
      color: COLORS.gray500,
  },
  list: {
    padding: 16,
    paddingBottom: 24,
  },
  bubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 16,
    marginBottom: 8,
  },
  bubbleMe: {
    alignSelf: 'flex-end',
    backgroundColor: COLORS.primary,
    borderBottomRightRadius: 4,
  },
  bubbleThem: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.gray100,
    borderBottomLeftRadius: 4,
  },
  text: {
    fontSize: 16,
  },
  textMe: {
    color: 'white',
  },
  textThem: {
    color: COLORS.gray900,
  },
  senderName: {
      fontSize: 10,
      color: COLORS.gray500,
      marginTop: 4
  },
  inputArea: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  input: {
    flex: 1,
    backgroundColor: COLORS.gray50,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginRight: 12,
    fontSize: 16,
    color: COLORS.gray900,
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});