import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../constants/theme';
import { useApp } from '../context/AppContext';

export default function CreateGroup() {
  const router = useRouter();
  const { createChatGroup } = useApp();
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');

  const handleCreate = () => {
      if(!name) {
          Alert.alert("Error", "Group name is required");
          return;
      }
      createChatGroup(name, desc);
      router.back();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Group Name</Text>
      <TextInput 
        style={styles.input}
        placeholder="e.g. Local Bakery Savers"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput 
        style={[styles.input, styles.textArea]}
        placeholder="What is this community about?"
        value={desc}
        onChangeText={setDesc}
        multiline
        numberOfLines={3}
        textAlignVertical="top"
      />
      
      <Text style={styles.note}>
          As a Donor, you can create groups to coordinate directly with your regular recipients.
      </Text>

      <TouchableOpacity style={styles.button} onPress={handleCreate}>
          <Text style={styles.buttonText}>Create Group</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 24,
  },
  label: {
      fontSize: 16,
      fontWeight: 'bold',
      color: COLORS.gray900,
      marginBottom: 8
  },
  input: {
      backgroundColor: COLORS.gray50,
      borderWidth: 1,
      borderColor: COLORS.gray200,
      borderRadius: 12,
      padding: 16,
      fontSize: 16,
      marginBottom: 24
  },
  textArea: {
      height: 100
  },
  note: {
      color: COLORS.gray500,
      fontSize: 14,
      marginBottom: 32,
      lineHeight: 20
  },
  button: {
      backgroundColor: COLORS.primary,
      padding: 18,
      borderRadius: 16,
      alignItems: 'center'
  },
  buttonText: {
      color: 'white',
      fontWeight: 'bold',
      fontSize: 16
  }
});