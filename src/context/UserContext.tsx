import React, { createContext, useState, useEffect, useMemo, type ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type UserState = Record<string, unknown> | null;

interface IUserContext {
  user: UserState;
  updateUser: (user: UserState) => Promise<void>;
  resetUser: () => Promise<void>;
}

export const UserContext = createContext<IUserContext>({
  user: null,
  updateUser: async () => {},
  resetUser: async () => {},
});

type Props = { children: ReactNode };

const STORAGE_KEY = 'currentUser';

export function UserProvider(props: Props) {
  const [userProfile, setUserProfile] = useState<UserState>(null);

  // Initialize user data from persistent storage
  useEffect(() => {
    let isActive = true;
    
    const initializeUserData = async () => {
      try {
        const persistedData = await AsyncStorage.getItem(STORAGE_KEY);
        if (isActive && persistedData !== null) {
          const parsedUserData = JSON.parse(persistedData);
          setUserProfile(parsedUserData);
        }
      } catch (error) {
        if (__DEV__) console.warn('UserContext: initialization failed', error);
      }
    };

    initializeUserData();
    
    return () => {
      isActive = false;
    };
  }, []);

  // Handle user data persistence
  const handleUserPersistence = async (userData: UserState) => {
    setUserProfile(userData);
    
    try {
      if (userData !== null) {
        const serializedData = JSON.stringify(userData);
        await AsyncStorage.setItem(STORAGE_KEY, serializedData);
      } else {
        await AsyncStorage.removeItem(STORAGE_KEY);
      }
    } catch (error) {
      if (__DEV__) console.warn('UserContext: persistence failed', error);
    }
  };

  // Update user profile
  const updateUser = async (newUserData: UserState) => {
    await handleUserPersistence(newUserData);
  };

  // Clear user profile
  const resetUser = async () => {
    await handleUserPersistence(null);
  };

  const contextValue = useMemo(() => ({
    user: userProfile,
    updateUser,
    resetUser,
  }), [userProfile]);

  return (
    <UserContext.Provider value={contextValue}>
      {props.children}
    </UserContext.Provider>
  );
}
