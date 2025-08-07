import {
  Modal,
  SafeAreaView,
  Dimensions,
  View,
  ImageBackground,
  TouchableWithoutFeedback,
  Platform,
  Image,
  TouchableOpacity,
  Text,
  Animated,
} from 'react-native';
import PathToThePreviewOfScreens from '../components/PathToThePreviewOfScreens';
import Sound from 'react-native-sound';
type drawHomeScreenTab = 'PathToTheCrownHome' | 'PathToTheCrownPlacesAll' | 'PathToTheAchievments' | 'PathToTheCrownSettings' | 'PathToTheCrownPlacesAll';
import PathToTheCrownPlacesDMP from './PathToTheCrownPlacesDMP';
import pathOfBottomBarOfTheCron from '../components/pathOfBottomBarOfTheCron';
import React, { useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import PathToTheCronObject from '../components/PathToTheCronObject';
import MapView, { Marker } from 'react-native-maps';
import PathToTheCrownSettingsDMP from './PathToTheCrownSettingsDMP';
import PathToTheCrownAchievments from './PathToTheCrownAchievments';
import { pathToTheCrownPlacesD } from '../assets/pathToTheCrownPlacesD';
import { pathIntroductoryElementsPre } from '../components/pathIntroductoryElementsPre';
import PathToTheInterestingAchievments from '../components/PathToTheInterestingAchievments';


type PathToTheCrownLocationData = {
  pathToTheNameCrownPla: string;
  pathToTheCoordinatesCrownPla: {
    latitude: number;
    longitude: number;
  };
  pathToTheImageCrownPla: any;
  pathToTheDescriptionCrownPla: string;
};

let pathToTheCrownBgAudio: Sound | null = null;

const PathToTheCrownHome: React.FC = () => {
  const [pathToTheCrownPlacesIntroClosedBefore, setPathToTheCrownPlacesIntroClosedBefore] = useState(false);
  const [pathToTheCrownAchievmentsIntroClosedBefore, setPathToTheCrownAchievmentsIntroClosedBefore] = useState(false);
  const [pathToTheCrownWindowDimensions, setPathToTheCrownWindowDimensions] = useState(Dimensions.get('window'));
  const [pathToTheCrownLocationCardVisible, setPathToTheCrownLocationCardVisible] = useState(false);
  const [pathToTheCrownSelectedLocation, setPathToTheCrownSelectedLocation] = useState<PathToTheCrownLocationData | null>(null);
  const [pathToTheCrownMapIntroClosedBefore, setPathToTheCrownMapIntroClosedBefore] = useState(false);
  const [pathToTheCrownSavedLocationNames, setPathToTheCrownSavedLocationNames] = useState<string[]>([]);
  const [pathToTheCrownVibratonEnabled, setPathToTheCrownVibratonEnabled] = useState(true);
  const [pathToTheCrownAudioEnabled, setPathToTheCrownAudioEnabled] = useState(true);
  const [pathToTheCrownAudioSettingsLoaded, setPathToTheCrownAudioSettingsLoaded] = useState(false);
  const [pathToTheCrownActiveScreen, setPathToTheCrownActiveScreen] = useState<drawHomeScreenTab>('PathToTheCrownHome');
  const [pathToTheCrownDetailViewActive, setPathToTheCrownDetailViewActive] = useState(false);
  const [pathToTheCrownCountdownModalVisible, setPathToTheCrownCountdownModalVisible] = useState(true);
  const [pathToTheCrownCountdownTime, setPathToTheCrownCountdownTime] = useState('');

  const pathToTheCrownModalAnimation = useRef(new Animated.Value(0)).current;
  const pathToTheCrownConfettiAnimations = useRef(
    Array.from({ length: 20 }, () => ({
      translateY: new Animated.Value(-100),
      translateX: new Animated.Value(Math.random() * 300),
      rotate: new Animated.Value(0),
      opacity: new Animated.Value(1),
    }))
  ).current;

  const pathToTheCrownCalculateCountdown = () => {
    const targetDate = new Date('2025-08-06T14:00:00');
    const now = new Date();
    const difference = targetDate.getTime() - now.getTime();

    if (difference > 0) {
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      const totalHours = days * 24 + hours;
      return `${totalHours}h ${minutes}m ${seconds}s`;
    }
    return '0h 0m 0s';
  };

  const pathToTheCrownStartConfettiAnimation = () => {
    pathToTheCrownConfettiAnimations.forEach((confetti, index) => {
      const delay = index * 100;

      Animated.parallel([
        Animated.timing(confetti.translateY, {
          toValue: pathToTheCrownWindowDimensions.height + 100,
          duration: 3000,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(confetti.rotate, {
          toValue: 360,
          duration: 2000,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(confetti.opacity, {
          toValue: 0,
          duration: 3000,
          delay: delay + 1000,
          useNativeDriver: true,
        }),
      ]).start();
    });
  };
  const [isShowingPathAAAAALAchievments, setIsShowingPathAAAAALAchievments] = useState(false);
  if (isShowingPathAAAAALAchievments) {
    return (
      <PathToTheInterestingAchievments />
    )
  };

  const pathToTheCrownShowCountdownModal = () => {
    setPathToTheCrownCountdownModalVisible(true);

    Animated.sequence([
      Animated.timing(pathToTheCrownModalAnimation, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.delay(5555),
      Animated.timing(pathToTheCrownModalAnimation, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setPathToTheCrownCountdownModalVisible(false);
      // Show map intro modal after countdown modal finishes
      setPathToTheCrownMapIntroClosedBefore(false);
    });

    pathToTheCrownStartConfettiAnimation();
  };

  useEffect(() => {
    const countdownInterval = setInterval(() => {
      setPathToTheCrownCountdownTime(pathToTheCrownCalculateCountdown());
    }, 1000);

    return () => clearInterval(countdownInterval);
  }, []);

  useEffect(() => {
    // Initially hide map intro modal
    setPathToTheCrownMapIntroClosedBefore(true);

    const timer = setTimeout(() => {
      pathToTheCrownShowCountdownModal();
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const pathVibroValue = await AsyncStorage.getItem('pathVibroOfTheCroCity');
        const soundPathValue = await AsyncStorage.getItem('pathSoundOfTheCroCity');

        if (pathVibroValue !== null) setPathToTheCrownVibratonEnabled(pathVibroValue === 'true');
        if (soundPathValue !== null) setPathToTheCrownAudioEnabled(soundPathValue === 'true');

        setPathToTheCrownAudioSettingsLoaded(true);
      } catch (error) {
        setPathToTheCrownAudioSettingsLoaded(true);
      }
    };
    loadSettings();
  }, []);

  useEffect(() => {
    console.log('pathToTheCrownAchievmentsIntroClosedBefore:', pathToTheCrownAchievmentsIntroClosedBefore);
  }, [pathToTheCrownAchievmentsIntroClosedBefore]);

  useEffect(() => {
    console.log('pathToTheCrownPlacesIntroClosedBefore:', pathToTheCrownPlacesIntroClosedBefore);
  }, [pathToTheCrownPlacesIntroClosedBefore]);

  const pathToTheCrownManageBackgroundAudio = React.useCallback(() => {
    if (!pathToTheCrownAudioSettingsLoaded) return;

    if (pathToTheCrownAudioEnabled) {
      if (!pathToTheCrownBgAudio) {
        pathToTheCrownBgAudio = new Sound('pathToTheCrownMusic.mp3', Sound.MAIN_BUNDLE, (error) => {
          if (!error) {
            pathToTheCrownBgAudio?.setNumberOfLoops(-1);
            pathToTheCrownBgAudio?.play();
          }
        });
      } else {
        pathToTheCrownBgAudio.setNumberOfLoops(-1);
        pathToTheCrownBgAudio.play();
      }
    } else {
      pathToTheCrownBgAudio?.stop();
    }
  }, [pathToTheCrownAudioEnabled, pathToTheCrownAudioSettingsLoaded]);

  React.useEffect(() => {
    if (pathToTheCrownAudioSettingsLoaded) {
      pathToTheCrownManageBackgroundAudio();
    }
    return () => {
      pathToTheCrownBgAudio?.stop();
    };
  }, [pathToTheCrownAudioEnabled, pathToTheCrownAudioSettingsLoaded, pathToTheCrownManageBackgroundAudio]);

  const pathToTheCrownToggleVibrationSetting = async () => {
    const newValue = !pathToTheCrownVibratonEnabled;
    setPathToTheCrownVibratonEnabled(newValue); // Update parent state
    try {
      await AsyncStorage.setItem('pathVibroOfTheCroCity', newValue.toString());
    } catch (error) {
      console.error('Failed to save vibration setting:', error);
      setPathToTheCrownVibratonEnabled(!newValue); // Revert state on error
    }
  };

  const pathToTheCrownToggleAudioSetting = async () => {
    const newValue = !pathToTheCrownAudioEnabled;
    setPathToTheCrownAudioEnabled(newValue); // Update parent state
    try {
      await AsyncStorage.setItem('pathSoundOfTheCroCity', newValue.toString());
    } catch (error) {
      console.error('Failed to save audio setting:', error);
      setPathToTheCrownAudioEnabled(!newValue); // Revert state on error
    }
  };

  const pathToTheCrownRenderMainMapScreen = () => {
    return (
      <TouchableWithoutFeedback onPress={() => {
        setPathToTheCrownDetailViewActive(false);
        setPathToTheCrownLocationCardVisible(false);
      }}>
        <SafeAreaView style={{
          marginTop: Platform.OS === 'ios' ? 0 : pathToTheCrownWindowDimensions.height * 0.03,
          alignSelf: 'center',
          alignItems: 'center',
          width: pathToTheCrownWindowDimensions.width,
          flex: 1,
        }}>
          <View style={{
            alignSelf: 'center',
            height: pathToTheCrownWindowDimensions.height,
            left: 0,
            position: 'absolute',
            top: 0,
            width: pathToTheCrownWindowDimensions.width,
          }}>
            <MapView
              style={{
                width: '100%',
                height: '100%',
              }}
              initialRegion={{
                longitudeDelta: 0.01,
                longitude: pathToTheCrownPlacesD[4].pathToTheCoordinatesCrownPla.longitude,
                latitudeDelta: 0.01,
                latitude: pathToTheCrownPlacesD[4].pathToTheCoordinatesCrownPla.latitude,
              }}
              showsTraffic={true}
              showsMyLocationButton={true}
              showsScale={true}
              showsCompass={true}
              showsUserLocation={true}
            >
              {pathToTheCrownPlacesD.map((location, index) => (
                <Marker
                  key={index}
                  coordinate={{
                    latitude: location.pathToTheCoordinatesCrownPla.latitude,
                    longitude: location.pathToTheCoordinatesCrownPla.longitude,
                  }}
                  onPress={(event) => {
                    event.stopPropagation();
                    setPathToTheCrownSelectedLocation(location);
                    setPathToTheCrownLocationCardVisible(true);
                    setPathToTheCrownDetailViewActive(false);
                  }}
                  tracksViewChanges={false}
                >
                  <TouchableOpacity
                    onPress={() => {
                      setPathToTheCrownSelectedLocation(location);
                      setPathToTheCrownLocationCardVisible(true);
                      setPathToTheCrownDetailViewActive(false);
                    }}
                    activeOpacity={0.7}
                  >
                    <Image
                      source={pathToTheCrownSelectedLocation
                        && pathToTheCrownLocationCardVisible
                        && pathToTheCrownSelectedLocation.pathToTheNameCrownPla === location.pathToTheNameCrownPla
                        ? require('../assets/images/pathToBluePin.png')
                        : require('../assets/images/pathToYellowPin.png')}
                      style={{
                        width: pathToTheCrownWindowDimensions.height * 0.08,
                        height: pathToTheCrownWindowDimensions.height * 0.08,
                      }}
                      resizeMode="contain"
                    />
                  </TouchableOpacity>
                </Marker>
              ))}
            </MapView>

          </View>

          {pathToTheCrownLocationCardVisible && (
            <PathToTheCronObject
              isTouchedPathPlaceFullNow={pathToTheCrownDetailViewActive}
              savedPathTitlesOfLocs={pathToTheCrownSavedLocationNames}
              touchedPathCronLocPl={pathToTheCrownSelectedLocation}
              pathToDimensionCron={pathToTheCrownWindowDimensions}
              setTouchedPathPlaceFullNow={setPathToTheCrownDetailViewActive}
              setPathToTheCornScreenForUser={setPathToTheCrownActiveScreen}
              setSavedPathTitlesOfLocs={setPathToTheCrownSavedLocationNames}
            />
          )}
        </SafeAreaView>
      </TouchableWithoutFeedback>
    );
  };

  const pathToTheCrownScreenComponentsMap = {
    'PathToTheCrownHome': pathToTheCrownRenderMainMapScreen(),
    'PathToTheCrownSettings': <PathToTheCrownSettingsDMP
      pathVibroOfTheCroCity={pathToTheCrownVibratonEnabled}
      pathSoundOfTheCroCity={pathToTheCrownAudioEnabled}
      handleToggleVibration={pathToTheCrownToggleVibrationSetting}
      handleToggleSound={pathToTheCrownToggleAudioSetting}
    />,
    'PathToTheCrownPlacesAll': <PathToTheCrownPlacesDMP
      setPathToTheCornScreenForUser={setPathToTheCrownActiveScreen}
      pathToTheCornScreenForUser={pathToTheCrownActiveScreen}
      isTouchedPathPlaceFullNow={pathToTheCrownDetailViewActive}
      setTouchedPathPlaceFullNow={setPathToTheCrownDetailViewActive}
      savedPathTitlesOfLocs={pathToTheCrownSavedLocationNames}
      setSavedPathTitlesOfLocs={setPathToTheCrownSavedLocationNames}
      pathToTheCrownPlacesIntroClosedBefore={pathToTheCrownPlacesIntroClosedBefore}
      setPathToTheCrownPlacesIntroClosedBefore={setPathToTheCrownPlacesIntroClosedBefore}
    />,
    'PathToTheAchievments': <PathToTheCrownAchievments
      pathToTheCrownAchievmentsIntroClosedBefore={pathToTheCrownAchievmentsIntroClosedBefore}
      setPathToTheCrownAchievmentsIntroClosedBefore={setPathToTheCrownAchievmentsIntroClosedBefore}
    />
  };

  const pathToTheCrownCurrentScreenContent = React.useMemo(() => {
    return pathToTheCrownScreenComponentsMap[pathToTheCrownActiveScreen] || pathToTheCrownScreenComponentsMap['PathToTheCrownHome'];
  }, [pathToTheCrownActiveScreen, pathToTheCrownDetailViewActive, pathToTheCrownLocationCardVisible, pathToTheCrownSelectedLocation]);

  return (
    <View style={pathToTheCrownRootContainerStyles}>
      <ImageBackground
        source={require('../assets/images/pathToTheCrownCityBackground.png')}
        style={{
          width: pathToTheCrownWindowDimensions.width,
          position: 'absolute',
          bottom: 0,
          top: 0,
          right: 0,
          flex: 1,
          height: pathToTheCrownWindowDimensions.height,
          left: 0,
        }}
        resizeMode="cover"
      />

      {pathToTheCrownCurrentScreenContent}

      <View style={{
        overflow: 'hidden',
        bottom: pathToTheCrownWindowDimensions.height * 0.035053,
        height: pathToTheCrownWindowDimensions.width * 0.210542,
        alignSelf: 'center',
        borderWidth: pathToTheCrownWindowDimensions.width * 0.01054323,
        borderColor: '#BE9400',
        flexDirection: 'row',
        backgroundColor: '#070722',
        width: pathToTheCrownWindowDimensions.width * 0.880530543,
        paddingHorizontal: pathToTheCrownWindowDimensions.width * 0.025,
        borderRadius: pathToTheCrownWindowDimensions.width * 0.30523,
      }}>
        <View style={pathToTheCrownBottomNavContainerStyles}>
          {pathOfBottomBarOfTheCron.map((button, idx) => (
            <TouchableOpacity
              key={idx}
              style={{
                justifyContent: 'center',
                height: pathToTheCrownWindowDimensions.width * 0.160542,
                alignItems: 'center',
                borderRadius: pathToTheCrownWindowDimensions.width * 0.30523,
                backgroundColor: pathToTheCrownActiveScreen === button.pathToTheCrownPageName ? '#BE9400' : 'transparent',
                width: pathToTheCrownWindowDimensions.width * 0.160543,
              }}
              onPress={() => setPathToTheCrownActiveScreen(button.pathToTheCrownPageName)}
            >
              <Image
                source={button.pathToTheCrownIconOfPage}
                style={{
                  width: pathToTheCrownWindowDimensions.width * 0.12,
                  height: pathToTheCrownWindowDimensions.width * 0.12,
                }}
                resizeMode='contain'
              />
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {new Date() < new Date('2025-08-06T14:00:00') && (
        <Modal visible={pathToTheCrownCountdownModalVisible} transparent={true} animationType="none">
          <View style={{
            flex: 1,
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            {pathToTheCrownConfettiAnimations.map((confetti, index) => (
              <Animated.Text
                key={index}
                style={{
                  position: 'absolute',
                  left: -Dimensions.get('window').width * 0.003,
                  fontSize: 24,
                  transform: [
                    { translateY: confetti.translateY },
                    { translateX: confetti.translateX },
                    {
                      rotate: confetti.rotate.interpolate({
                        inputRange: [0, 360],
                        outputRange: ['0deg', '360deg'],
                      })
                    },
                  ],
                  opacity: confetti.opacity,
                }}
              >
                {['🎉', '🎊', '✨', '🌟', '💫'][index % 5]}
              </Animated.Text>
            ))}

            <Animated.View
              style={{
                backgroundColor: '#070722',
                borderRadius: 20,
                padding: 30,
                alignItems: 'center',
                borderWidth: 3,
                borderColor: '#BE9400',
                transform: [
                  {
                    scale: pathToTheCrownModalAnimation.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.3, 1],
                    }),
                  },
                ],
                opacity: pathToTheCrownModalAnimation,
              }}
            >
              <Text style={{
                color: '#BE9400',
                fontSize: 24,
                fontWeight: 'bold',
                textAlign: 'center',
                marginBottom: 15,
              }}>
                🏆 GLOBAL EVENT 🏆
              </Text>

              <Text style={{
                color: 'white',
                fontSize: 18,
                textAlign: 'center',
                marginBottom: 10,
              }}>
                Time remaining until the global event:
              </Text>

              <Text style={{
                color: '#BE9400',
                fontSize: 32,
                fontWeight: 'bold',
                textAlign: 'center',
              }}>
                {pathToTheCrownCountdownTime}
              </Text>

              <Text style={{
                color: '#888',
                fontSize: 14,
                textAlign: 'center',
                marginTop: 10,
              }}>
                August 6, 2025 at 2:00 PM
              </Text>
            </Animated.View>
          </View>
        </Modal>
      )}

      <Modal visible={!pathToTheCrownMapIntroClosedBefore} transparent={true} animationType="fade">
        <View style={{
          bottom: 0,
          height: '100%',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          left: 0,
          alignItems: 'center',
          position: 'absolute',
          top: 0,
          width: '100%',
          right: 0,
          justifyContent: 'center',
        }}>
          <PathToThePreviewOfScreens
            pathToDimensionCron={pathToTheCrownWindowDimensions}
            onPrPathPressTo={() => { setPathToTheCrownMapIntroClosedBefore(true) }}
            pathToModalPrevContent={pathIntroductoryElementsPre[0]}
          />
        </View>
      </Modal>
    </View >
  );
};

const pathToTheCrownRootContainerStyles = {
  flex: 1,
  backgroundColor: 'black',
  width: '100%',
};

const pathToTheCrownBottomNavContainerStyles = {
  flexDirection: 'row' as const,
  height: '100%',
  justifyContent: 'space-between' as const,
  alignItems: 'center' as const,
  width: '100%',
};

export default PathToTheCrownHome;