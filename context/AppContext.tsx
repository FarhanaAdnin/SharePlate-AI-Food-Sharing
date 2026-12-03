import React, { createContext, useContext, useState, useEffect } from 'react';
import { FoodItem, foodItems as initialFoodItems } from '../constants/data';
import { db } from '../services/firebase'; 
import { 
  collection, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  doc, 
  deleteDoc,
  query,
  orderBy 
} from 'firebase/firestore';

type UserRole = 'DONOR' | 'RECIPIENT' | 'ADMIN' | null;

export interface UserProfile {
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  bio?: string;
  location?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
  date: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  sender: string; 
  timestamp: number;
}

export interface ChatGroup {
    id: string;
    name: string;
    members: number; // Derived from memberList.length usually, but kept for compatibility
    memberList: string[]; // List of names of people in the group
    desc: string;
    isOwner: boolean; 
    isMember: boolean; 
    messages: ChatMessage[];
}

export interface DirectChat {
    id: string;
    participants: string[]; 
    unreadCount: Record<string, number>; 
    messages: ChatMessage[];
    lastMessageTime?: string;
}

// Mock User Directory for Group Adds
export const MOCK_ALL_USERS = [
    { name: 'Jane Smith', role: 'RECIPIENT' },
    { name: 'John Doe', role: 'DONOR' },
    { name: 'Alice Johnson', role: 'RECIPIENT' },
    { name: 'Bob Brown', role: 'RECIPIENT' },
    { name: 'Green Cafe', role: 'DONOR' },
];

interface AppContextType {
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  userProfile: UserProfile | null;
  setUserProfile: (profile: UserProfile | null) => void;
  logout: () => void;
  deleteAccount: () => void;
  
  // Food Data
  availableItems: FoodItem[];
  claimedItems: FoodItem[];
  donationHistory: FoodItem[];
  
  // Actions
  addToClaimed: (item: FoodItem) => void;
  addListing: (item: FoodItem) => void;
  updateListing: (id: string, updates: Partial<FoodItem>) => void;
  removeListing: (id: string) => void;
  markAsPickedUp: (id: string) => void;
  
  // Chat
  chatGroups: ChatGroup[];
  directChats: DirectChat[];
  createChatGroup: (name: string, desc: string) => void;
  deleteChatGroup: (groupId: string) => void;
  joinGroup: (groupId: string) => void;
  leaveGroup: (groupId: string) => void;
  addMemberToGroup: (groupId: string, memberName: string) => void;
  removeMemberFromGroup: (groupId: string, memberName: string) => void;
  startDirectChat: (partnerName: string) => string;
  sendMessage: (chatId: string, text: string, type: 'DIRECT' | 'GROUP') => void;
  markChatAsRead: (chatId: string) => void;
  
  // Notifications
  notifications: Notification[];
  addNotification: (notification: Notification) => void;
  
  // Directory
  allUsers: { name: string, role: string }[];
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  
  // Food Data State
  const [availableItems, setAvailableItems] = useState<FoodItem[]>(initialFoodItems);
  const [claimedItems, setClaimedItems] = useState<FoodItem[]>([]);
  const [donationHistory, setDonationHistory] = useState<FoodItem[]>([]); 

  // Chat and Notifications
  const [chatGroups, setChatGroups] = useState<ChatGroup[]>([
      { 
          id: '1', 
          name: 'Downtown Food Savers', 
          members: 2, 
          memberList: ['Jane Smith', 'Alice Johnson'],
          desc: 'Coordinating surplus in downtown.', 
          isOwner: false,
          isMember: false,
          messages: [] 
      },
      { 
          id: '2', 
          name: 'Vegan Share Group', 
          members: 1, 
          memberList: ['Bob Brown'],
          desc: 'Plant-based sharing only.', 
          isOwner: false,
          isMember: false,
          messages: []
      },
  ]);

  const [directChats, setDirectChats] = useState<DirectChat[]>([
      {
          id: '101',
          participants: ['Guest', 'Green Cafe'], 
          unreadCount: { 'Guest': 1, 'Green Cafe': 0 }, 
          messages: [
             { id: 'm1', text: 'Hi, is the salad bowl still available?', sender: 'Guest', timestamp: Date.now() - 7200000 },
             { id: 'm2', text: 'Yes, it is! You can pick it up anytime before 6 PM.', sender: 'Green Cafe', timestamp: Date.now() - 3600000 }
          ],
          lastMessageTime: '1h ago'
      },
      {
          id: '102',
          participants: ['Guest', 'Mike Baker'], 
          unreadCount: { 'Guest': 0, 'Mike Baker': 0 }, 
          messages: [
             { id: 'm3', text: 'Thanks for the sourdough bread, it was delicious!', sender: 'Guest', timestamp: Date.now() - 172800000 },
             { id: 'm4', text: 'You\'re very welcome! Glad you enjoyed it.', sender: 'Mike Baker', timestamp: Date.now() - 86400000 }
          ],
          lastMessageTime: '1d ago'
      }
  ]);

  const [notifications, setNotifications] = useState<Notification[]>([
    { id: '1', title: 'Welcome to SharePlate', message: 'Thanks for joining our community!', type: 'success', date: 'Just now' },
  ]);

  // --- Database Synchronization ---
  useEffect(() => {
    // If DB is initialized, sync food items
    if (db) {
        const q = query(collection(db, 'foodItems'), orderBy('name')); // Simple sort
        
        const unsubscribe = onSnapshot(q, (snapshot) => {
            const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as FoodItem[];
            
            // Distribute items to categories
            // KEEP CLAIMED and PAUSED items in the availableItems list so they persist in listings
            setAvailableItems(items.filter(i => i.status === 'AVAILABLE' || i.status === 'CLAIMED' || i.status === 'PAUSED'));
            
            // For user specific lists
            if (userProfile?.name) {
                setDonationHistory(items.filter(i => i.donorName === userProfile.name));
                // Update claimed logic to check array of claimants
                setClaimedItems(items.filter(i => 
                    i.claimants?.some(c => c.name === userProfile.name) || 
                    i.claimedBy?.name === userProfile.name // fallback
                ));
            }
        }, (error) => {
            console.warn("Firestore sync failed (using local fallback):", error);
        });

        return () => unsubscribe();
    }
  }, [userProfile, userRole]); 

  // --- Sync Static Chats to Logged In User ---
  useEffect(() => {
    if (userProfile?.name) {
      setDirectChats(prev => prev.map(chat => {
        if (chat.participants.includes('Guest')) {
          const newParticipants = chat.participants.map(p => p === 'Guest' ? userProfile.name : p);
          // Transfer unread count key
          const newUnread = { ...chat.unreadCount };
          if (newUnread['Guest'] !== undefined) {
             newUnread[userProfile.name] = newUnread['Guest'];
             delete newUnread['Guest'];
          }
          // Update message sender in static messages
          const newMessages = chat.messages.map(msg => ({
             ...msg,
             sender: msg.sender === 'Guest' ? userProfile.name : msg.sender
          }));
          
          return {
            ...chat,
            participants: newParticipants,
            unreadCount: newUnread,
            messages: newMessages
          };
        }
        return chat;
      }));
    }
  }, [userProfile]);

  const addToClaimed = async (item: FoodItem) => {
    // 1. Calculate Quantity Logic
    const currentQtyString = item.quantity || '1';
    let currentQty = parseInt(currentQtyString);
    if (isNaN(currentQty)) currentQty = 1;
    
    // Safety check
    if (currentQty <= 0) return;

    const newQty = currentQty - 1;
    // Extract suffix if present (e.g. "5 Bowls" -> " Bowls")
    const suffix = currentQtyString.replace(/^[0-9]+/, ''); 
    const newQtyString = `${newQty}${suffix}`;

    const claimDetails = {
        id: Math.random().toString(),
        name: userProfile?.name || 'Guest User',
        avatar: userProfile?.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userProfile?.name || 'G')}&background=random`,
        claimedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        pickedUp: false
    };

    // Construct new list of claimants
    const updatedClaimants = [...(item.claimants || []), claimDetails];
    
    // Determine Status: If qty is 0, it is fully CLAIMED. Otherwise still AVAILABLE.
    const newStatus = newQty === 0 ? 'CLAIMED' : 'AVAILABLE';

    const updatedItem = { 
        ...item, 
        status: newStatus, 
        quantity: newQtyString,
        claimants: updatedClaimants,
        claimedBy: claimDetails // Latest claimant for simple views
    } as FoodItem;

    // 2. Optimistic Update
    // Update the main listing
    setAvailableItems(prev => prev.map(i => i.id === item.id ? updatedItem : i));
    setDonationHistory(prev => prev.map(i => i.id === item.id ? updatedItem : i));
    
    // Add to user's personal claimed list
    setClaimedItems((prev) => [...prev, updatedItem]);

    // 3. Database Update
    if (db) {
        try {
            const docRef = doc(db, 'foodItems', item.id);
            await updateDoc(docRef, {
                status: newStatus,
                quantity: newQtyString,
                claimants: updatedClaimants,
                claimedBy: claimDetails
            });
        } catch (e) {
            console.error("Failed to claim in DB:", e);
        }
    }

    addNotification({
        id: Math.random().toString(),
        title: 'Food Claimed',
        message: `You successfully claimed ${item.name}.`,
        type: 'success',
        date: 'Just now'
    });
  };

  const markAsPickedUp = async (id: string) => {
    // Find the item
    const currentItem = availableItems.find(i => i.id === id);
    if (!currentItem) return;

    // Update claimants for current user to set pickedUp = true
    const updatedClaimants = (currentItem.claimants || []).map(c => {
         // Match by name as fallback for ID
         if (c.name === userProfile?.name) {
             return { ...c, pickedUp: true };
         }
         return c;
    });

    const updateItem = (items: FoodItem[]) => items.map(i => 
         i.id === id ? { ...i, claimants: updatedClaimants } as FoodItem : i
    );
    
    setAvailableItems(updateItem);
    setClaimedItems(updateItem);
    setDonationHistory(updateItem);

    // Database Update
    if (db) {
        try {
            await updateDoc(doc(db, 'foodItems', id), { claimants: updatedClaimants });
        } catch (e) { console.error("DB Error:", e); }
    }

    addNotification({
        id: Math.random().toString(),
        title: 'Pickup Confirmed',
        message: 'Transaction complete.',
        type: 'success',
        date: 'Just now'
    });
  };

  const addListing = async (item: FoodItem) => {
    // Local Update
    setAvailableItems((prev) => [item, ...prev]);
    setDonationHistory((prev) => [item, ...prev]);
    
    // Database Update
    if (db) {
        try {
            const { id, ...data } = item; 
            await addDoc(collection(db, 'foodItems'), data);
        } catch (e) { console.error("DB Error:", e); }
    }
    
    addNotification({
        id: Math.random().toString(),
        title: 'Listing Published',
        message: `${item.name} is now live.`,
        type: 'success',
        date: 'Just now'
    });
  };

  const updateListing = async (id: string, updates: Partial<FoodItem>) => {
    const updater = (prev: FoodItem[]) => prev.map(item => item.id === id ? { ...item, ...updates } : item);
    setAvailableItems(updater);
    setDonationHistory(updater);
    setClaimedItems(updater); 

    if (db) {
        try {
            await updateDoc(doc(db, 'foodItems', id), updates);
        } catch (e) { console.error("DB Error:", e); }
    }
  };

  const removeListing = async (id: string) => {
    setAvailableItems((prev) => prev.filter(item => item.id !== id));
    setDonationHistory((prev) => prev.filter(item => item.id !== id));

    if (db) {
        try {
            await deleteDoc(doc(db, 'foodItems', id));
        } catch (e) { console.error("DB Error:", e); }
    }
  };

  const createChatGroup = (name: string, desc: string) => {
      const myName = userProfile?.name || 'Me';
      const newGroup: ChatGroup = {
          id: Math.random().toString(),
          name,
          desc,
          members: 1,
          memberList: [myName],
          isOwner: true,
          isMember: true,
          messages: []
      };
      setChatGroups(prev => [newGroup, ...prev]);
  };

  const deleteChatGroup = (groupId: string) => {
      setChatGroups(prev => prev.filter(g => g.id !== groupId));
  };

  const joinGroup = (groupId: string) => {
    const myName = userProfile?.name || 'Me';
    setChatGroups(prev => prev.map(g => {
        if(g.id === groupId) {
            if(g.memberList.includes(myName)) return { ...g, isMember: true };
            return { 
                ...g, 
                members: g.members + 1, 
                memberList: [...g.memberList, myName],
                isMember: true 
            };
        }
        return g;
    }));
  };

  const leaveGroup = (groupId: string) => {
    const myName = userProfile?.name || 'Me';
    setChatGroups(prev => prev.map(g => {
        if (g.id === groupId) {
             const newList = g.memberList.filter(m => m !== myName);
             return { 
                 ...g, 
                 members: newList.length, 
                 memberList: newList,
                 isMember: false 
             };
        }
        return g;
    }));
  };

  const addMemberToGroup = (groupId: string, memberName: string) => {
      setChatGroups(prev => prev.map(g => {
          if (g.id === groupId && !g.memberList.includes(memberName)) {
              return {
                  ...g,
                  members: g.members + 1,
                  memberList: [...g.memberList, memberName]
              };
          }
          return g;
      }));
  };

  const removeMemberFromGroup = (groupId: string, memberName: string) => {
      setChatGroups(prev => prev.map(g => {
          if (g.id === groupId) {
              const newList = g.memberList.filter(m => m !== memberName);
              return {
                  ...g,
                  members: newList.length,
                  memberList: newList
              };
          }
          return g;
      }));
  };

  const startDirectChat = (partnerName: string): string => {
    const myName = userProfile?.name || 'Guest';
    
    // Check if chat already exists between these two people
    const existingChat = directChats.find(c => 
        c.participants.includes(myName) && c.participants.includes(partnerName)
    );
    if (existingChat) {
        return existingChat.id;
    }
    
    const newId = Math.random().toString();
    const newChat: DirectChat = {
        id: newId,
        participants: [myName, partnerName],
        unreadCount: { [myName]: 0, [partnerName]: 0 },
        messages: [],
        lastMessageTime: ''
    };
    
    setDirectChats(prev => [newChat, ...prev]);
    return newId;
  };

  const sendMessage = (chatId: string, text: string, type: 'DIRECT' | 'GROUP') => {
      const myName = userProfile?.name || 'Guest';
      const newMessage: ChatMessage = {
          id: Math.random().toString(),
          text,
          sender: myName,
          timestamp: Date.now()
      };

      if (type === 'GROUP') {
          setChatGroups(prev => prev.map(g => g.id === chatId ? { ...g, messages: [...g.messages, newMessage] } : g));
      } else {
          setDirectChats(prev => prev.map(c => {
             if (c.id === chatId) {
                 const newUnread = { ...c.unreadCount };
                 c.participants.forEach(p => {
                     if (p !== myName) {
                         newUnread[p] = (newUnread[p] || 0) + 1;
                     }
                 });

                 return { 
                     ...c, 
                     messages: [...c.messages, newMessage], 
                     unreadCount: newUnread,
                     lastMessageTime: 'Just now' 
                 };
             }
             return c;
          }));
      }
  };

  const markChatAsRead = (chatId: string) => {
    const myName = userProfile?.name || 'Guest';
    setDirectChats(prev => prev.map(c => {
        if (c.id === chatId) {
            return {
                ...c,
                unreadCount: { ...c.unreadCount, [myName]: 0 }
            };
        }
        return c;
    }));
  };

  const addNotification = (notification: Notification) => {
    setNotifications(prev => [notification, ...prev]);
  };

  const logout = () => {
    setUserRole(null);
    setUserProfile(null);
  };

  const deleteAccount = () => {
    setUserRole(null);
    setUserProfile(null);
    setClaimedItems([]);
    setDonationHistory([]);
    setNotifications([]);
  };

  return (
    <AppContext.Provider value={{ 
      userRole, 
      setUserRole, 
      userProfile, 
      setUserProfile,
      logout,
      deleteAccount,
      availableItems,
      claimedItems, 
      donationHistory,
      addToClaimed,
      addListing,
      updateListing,
      removeListing,
      markAsPickedUp,
      chatGroups,
      createChatGroup,
      deleteChatGroup,
      joinGroup,
      leaveGroup,
      addMemberToGroup,
      removeMemberFromGroup,
      startDirectChat,
      directChats,
      sendMessage,
      markChatAsRead,
      notifications,
      addNotification,
      allUsers: MOCK_ALL_USERS
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}