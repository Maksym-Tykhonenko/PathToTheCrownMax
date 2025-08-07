import React, { useMemo, useState } from 'react';
import { View, Dimensions, ImageBackground, TouchableOpacity, StyleSheet, SafeAreaView, Image, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { pathToTheCronOnboardDataOfSlides } from '../pathToTheCronOnboardDataOfSlides';
import { fonts } from '../assets/fonts';
import LinearGradient from 'react-native-linear-gradient';

const PathToTheCrownOnboarding: React.FC = () => {
  const pathToTheCrownNavigationController = useNavigation();
  const [pathToTheCrownCurrentOnboardingIndex, setPathToTheCrownCurrentOnboardingIndex] = useState(0);
  const pathToTheCrownScreenDimensions = Dimensions.get('window');

  const pathToTheCrownHandleNextButtonPress = React.useCallback(() => {
    const isLastSlide = pathToTheCrownCurrentOnboardingIndex >= pathToTheCronOnboardDataOfSlides.length - 1;
    
    if (isLastSlide) {
      pathToTheCrownNavigationController.replace && pathToTheCrownNavigationController.replace('PathToTheCrownHome');
    } else {
      setPathToTheCrownCurrentOnboardingIndex(prev => prev + 1);
    }
  }, [pathToTheCrownCurrentOnboardingIndex, pathToTheCrownNavigationController]);

  const pathToTheCrownCurrentSlideData = useMemo(() => {
    return pathToTheCronOnboardDataOfSlides[pathToTheCrownCurrentOnboardingIndex];
  }, [pathToTheCrownCurrentOnboardingIndex]);

  return (
    <View style={pathToTheCrownOnboardingStyles.pathToTheCrownMainContainer}>
      <ImageBackground
        source={require('../assets/images/pathToTheCrownCityBackground.png')}
        style={{
          position: 'absolute',
          width: pathToTheCrownScreenDimensions.width * 1.11,
          height: pathToTheCrownScreenDimensions.height,
          alignSelf: 'center',
          zIndex: 0
        }}
        resizeMode="cover"
      />
      
      <SafeAreaView style={pathToTheCrownOnboardingStyles.pathToTheCrownSafeContainer}>
        <View style={{
          backgroundColor: '#070722',
          borderColor: '#BE9400',
          borderWidth: pathToTheCrownScreenDimensions.width * 0.003950234,
          borderRadius: pathToTheCrownScreenDimensions.width * 0.0480243,
          width: pathToTheCrownScreenDimensions.width * 0.890234,
          flex: 1,
          alignSelf: 'center',
          marginVertical: pathToTheCrownScreenDimensions.height * 0.0250432,
          padding: pathToTheCrownScreenDimensions.height * 0.0250432,
        }}>
          <Image
            source={pathToTheCrownCurrentSlideData.pathOnboardingImageTo}
            style={{
              alignSelf: 'center',
              width: '110%',
              height: pathToTheCrownScreenDimensions.height * 0.310003454,
              zIndex: 10,
              borderRadius: pathToTheCrownScreenDimensions.width * 0.0550432,
            }}
            resizeMode={pathToTheCrownCurrentSlideData.pathOnboardingResizeImageTo || 'stretch'}
          />
          
          <Text style={{
            textAlign: 'center',
            fontFamily: fonts.montserratBold,
            marginVertical: pathToTheCrownScreenDimensions.height * 0.0310345,
            color: '#FFD542',
            fontSize: pathToTheCrownScreenDimensions.width * 0.0610432,
          }}>
            {pathToTheCrownCurrentSlideData.pathOnboardingToTitle}
          </Text>

          <Text style={{
            textAlign: 'center',
            fontSize: pathToTheCrownScreenDimensions.width * 0.044098,
            color: '#fff',
            fontFamily: fonts.montserratRegular,
          }}>
            {pathToTheCrownCurrentSlideData.pathOnboardingDescriptionTo}
          </Text>
        </View>

        <TouchableOpacity 
          style={{
            alignItems: 'center',
            overflow: 'hidden',
            width: pathToTheCrownScreenDimensions.width * 0.59024,
            height: pathToTheCrownScreenDimensions.height * 0.080423,
            borderColor: '#BE9400',
            borderRadius: pathToTheCrownScreenDimensions.width * 0.5,
            justifyContent: 'center',
            backgroundColor: '#0A0262',
            borderWidth: pathToTheCrownScreenDimensions.width * 0.00450432,
            alignSelf: 'center',
          }} 
          onPress={pathToTheCrownHandleNextButtonPress}
          activeOpacity={0.90123}
        >
          <LinearGradient 
            colors={['#C28162', '#71326A', '#3D3D87']}
            style={{
              position: 'absolute',
              width: '100%',
              height: '100%',
            }}
            locations={[0, 0.27, 0.74]}
            start={{ x: 0, y: 0.5 }}
            end={{ x: 1, y: 0.5 }}
          />
          <Text style={{
            fontFamily: fonts.montserratBold,
            color: '#ffffff',
            fontSize: pathToTheCrownScreenDimensions.width * 0.080234,
          }}>
            {pathToTheCrownCurrentOnboardingIndex === pathToTheCronOnboardDataOfSlides.length - 1 ? 'BEGIN' : 'NEXT'}
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    </View>
  );
};

const pathToTheCrownOnboardingStyles = StyleSheet.create({
  pathToTheCrownMainContainer: {
    flex: 1,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  pathToTheCrownSafeContainer: {
    flex: 1,
  },
});

export default PathToTheCrownOnboarding;