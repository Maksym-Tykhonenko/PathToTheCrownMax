import React, { useContext, useState, useCallback, useEffect, useMemo, useRef } from 'react';
import { View, Image, StyleSheet, Dimensions, Animated, SafeAreaView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DeviceInfo from 'react-native-device-info';
import { UserContext } from '../context/UserContext';
import PathToTheLoading8414OfCronApp from '../components/PathToTheLoading8414OfCronApp';

const pathToTheCrownOnboardingKey = 'volcano_onboarded';
const pathToTheCrownUserDataKey = 'volcano_user_';

const PathToTheLoadingEcranCron: React.FC = () => {
  const pathToTheCrownNavController = useNavigation();
  const pathToTheCrownUserManager = useContext(UserContext);
  const pathToTheCrownScreenSize = Dimensions.get('window');
  const pathToTheCrownOpacityRef = useRef(new Animated.Value(0)).current;
  const [pathToTheCrownNavigationDestination, setPathToTheCrownNavigationDestination] = useState('PathToTheCrownHome');
  const [pathToTheCrownAppReadyState, setPathToTheCrownAppReadyState] = useState(false);

  const pathToTheCrownProcessUserData = useMemo(() => {
    return async () => {
      let destinationScreen = 'PathToTheCrownHome';
      
      try {
        const deviceIdentifier = await DeviceInfo.getUniqueId();
        const userStorageKey = `${pathToTheCrownUserDataKey}${deviceIdentifier}`;
        
        const [onboardingStatus, userData] = await Promise.all([
          AsyncStorage.getItem(pathToTheCrownOnboardingKey),
          AsyncStorage.getItem(userStorageKey)
        ]);

        if (userData) {
          const parsedData = JSON.parse(userData);
          await pathToTheCrownUserManager.updateUser(parsedData);
          destinationScreen = 'PathToTheCrownHome';
        } else if (!onboardingStatus) {
          await AsyncStorage.setItem(pathToTheCrownOnboardingKey, 'true');
          destinationScreen = 'PathToTheCrownOnboarding';
        }
      } catch (error) {
        console.warn('PathToTheCrown initialization error:', error);
        destinationScreen = 'PathToTheCrownHome';
      }
      
      setPathToTheCrownNavigationDestination(destinationScreen);
      setPathToTheCrownAppReadyState(true);
    };
  }, [pathToTheCrownUserManager.updateUser]);

  useEffect(() => {
    pathToTheCrownProcessUserData();
  }, [pathToTheCrownProcessUserData]);

  useEffect(() => {
    Animated.timing(pathToTheCrownOpacityRef, {
      toValue: 1,
      duration: 6200,
      useNativeDriver: true,
    }).start();
  }, [pathToTheCrownOpacityRef]);

  

  return (
    <SafeAreaView style={pathToTheCrownLoadingContainerStyle}>
      <Animated.View style={{ opacity: pathToTheCrownOpacityRef, flex: 1 }}>
        <Image
          source={require('../assets/images/pathToTheCrownCityBackground.png')}
          style={{
            bottom: 0,
            top: 0,
            right: 0,
            height: pathToTheCrownScreenSize.height * 1.1231902,
            width: pathToTheCrownScreenSize.width * 1.120234,
            left: 0,
            position: 'absolute',
          }}
          resizeMode="cover"
        />
        
        <View style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          marginTop: pathToTheCrownScreenSize.height * 0.21,
        }}>
          <Image
            source={require('../assets/images/pathToTheCrownImg.png')}
            style={{
              width: pathToTheCrownScreenSize.width * 0.7,
              height: pathToTheCrownScreenSize.width * 0.7,
            }}
            resizeMode="contain"
          />
          
          <View style={{ 
            marginTop: pathToTheCrownScreenSize.height * 0.05,
            alignSelf: 'center'
          }}>
            <PathToTheLoading8414OfCronApp />
          </View>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
};

const pathToTheCrownLoadingContainerStyle = {
  flex: 1,
  backgroundColor: '#070722'
};

export default PathToTheLoadingEcranCron;