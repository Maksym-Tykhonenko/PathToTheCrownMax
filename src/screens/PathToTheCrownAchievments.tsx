import { pathIntroductoryElementsPre } from '../components/pathIntroductoryElementsPre';
import PathToThePreviewOfScreens from '../components/PathToThePreviewOfScreens';
import { pathToTheAchievments } from '../components/pathToTheAchievments';
import { fonts } from '../assets/fonts';
import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
    TouchableOpacity,
    Modal,
    SafeAreaView,
    Text,
    Image,
    Dimensions,
    View,
    TouchableWithoutFeedback,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';


interface PathToTheCrownAchievmentsProps {
    setPathToTheCrownAchievmentsIntroClosedBefore: (value: boolean) => void;
    pathToTheCrownAchievmentsIntroClosedBefore: boolean;
}

const PathToTheCrownAchievments: React.FC<PathToTheCrownAchievmentsProps> = ({  }) => {
    const [quizAchievementsCount, setQuizAchievementsCount] = useState<number>(0);
    const [expandedAchievement, setExpandedAchievement] = useState<number | null>(null);
    const pathDimension = Dimensions.get('window');
    const [locationAchievementsCount, setLocationAchievementsCount] = useState<number>(0);
    const [unlockedAchievements, setUnlockedAchievements] = useState<number[]>([]);
const [pathToTheCrownAchievmentsIntroClosedBefore, setPathToTheCrownAchievmentsIntroClosedBefore] = useState(false);
    useEffect(() => {
        const loadAchievements = async () => {
            const locationsCount = await AsyncStorage.getItem('path_to_saved_places_in_storage');
            const quizzesCount = parseInt(await AsyncStorage.getItem('quizzesCount') || '0', 10);

            const unlocked = pathToTheAchievments.filter(achievement => {
                if (
                    achievement.category.includes('Location') &&
                    locationsCount &&
                    locationsCount.length >= parseInt(achievement.condition)
                ) {
                    return true;
                }
                if (achievement.category.includes('Quiz') && quizzesCount >= parseInt(achievement.condition)) {
                    return true;
                }
                return false;
            }).map(achievement => achievement.id);

            setUnlockedAchievements(unlocked);

            // Розрахунок кількості виконаних досягнень
            const locationCount = pathToTheAchievments.filter(
                achievement => achievement.category.includes('Location') && unlocked.includes(achievement.id)
            ).length;

            const quizCount = pathToTheAchievments.filter(
                achievement => achievement.category.includes('Quiz') && unlocked.includes(achievement.id)
            ).length;

            setLocationAchievementsCount(locationCount);
            setQuizAchievementsCount(quizCount);
        };

        loadAchievements();
    }, []);

    const pathToTheLinearGradient = () => (
        <LinearGradient
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={{
                height: '100%',
                position: 'absolute',
                width: '100%',
            }}
            locations={[0, 0.27, 0.74]}
            colors={['#C28162', '#71326A', '#3D3D87']}
        />
    );

    return (
        <SafeAreaView style={{paddingHorizontal: pathDimension.width * 0.05, width: '100%', flex: 1}}>
            <View style={{
                marginBottom: pathDimension.height * 0.02,
                justifyContent: 'space-between',
                flexDirection: 'row',
                alignSelf: 'center',
                width: '91%',
            }}>
                <View style={{
                    alignItems: 'center',
                    width: '44.4%',
                    justifyContent: 'flex-start',
                    flexDirection: 'row',
                    alignSelf: 'center',
                }}>
                    <Image
                        source={require('../assets/images/mapCoinImage.png')}
                        style={{
                            height: pathDimension.height * 0.07,
                            width: pathDimension.height * 0.07,
                            marginRight: pathDimension.width * 0.025,
                        }}
                        resizeMode="contain"
                    />
                    <Text style={{
                        color: '#fff',
                        fontSize: pathDimension.width * 0.08,
                        fontFamily: fonts.montserratBold,
                    }}>
                        X {locationAchievementsCount}
                    </Text>
                </View>

                <View style={{
                    alignItems: 'center',
                    justifyContent: 'flex-start',
                    alignSelf: 'center',
                    flexDirection: 'row',
                    width: '44.4%',
                }}>
                    <Image
                        source={require('../assets/images/brainCoinImage.png')}
                        style={{
                            height: pathDimension.height * 0.07,
                            marginRight: pathDimension.width * 0.025,
                            width: pathDimension.height * 0.07,
                        }}
                        resizeMode="contain"
                    />
                    <Text style={{
                        color: '#fff',
                        fontSize: pathDimension.width * 0.08,
                        fontFamily: fonts.montserratBold,
                    }}>
                        X {quizAchievementsCount}
                    </Text>
                </View>
            </View>
            <View style={{
                alignSelf: 'center',
                width: '88%',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                flexDirection: 'row',
            }}>
                {pathToTheAchievments.map(achievement => {
                    const isUnlocked = unlockedAchievements.includes(achievement.id);
                    const isExpanded = expandedAchievement === achievement.id;

                    return (
                        <TouchableOpacity
                            key={achievement.id}
                            style={{
                                alignItems: 'center',
                                backgroundColor: isExpanded ? '#070722' : 'transparent',
                                height: pathDimension.width * 0.4,
                                marginBottom: pathDimension.height * 0.02,
                                borderWidth: pathDimension.width * 0.005,
                                borderColor: '#BE9400',
                                borderRadius: pathDimension.width * 0.5555023,
                                justifyContent: 'center',
                                overflow: 'hidden',
                                width: pathDimension.width * 0.4,
                            }}
                            onPress={() => {
                                setExpandedAchievement(isExpanded ? null : achievement.id);
                            }}
                        >
                            {isExpanded ? (
                                <Text style={{
                                    paddingHorizontal: pathDimension.width * 0.03,
                                    fontSize: pathDimension.width * 0.035,
                                    textAlign: 'center',
                                    color: '#fff',
                                    fontFamily: fonts.montserratRegular,
                                }}>
                                    {achievement.description}
                                </Text>
                            ) : (
                                <>
                                    {pathToTheLinearGradient()}
                                    <Image
                                        source={isUnlocked
                                            ? achievement.image
                                            : require('../assets/images/pathToTheAchievmentsImages/locked.png')}
                                        style={{
                                            alignSelf: 'center',
                                            height: isUnlocked ? pathDimension.width * 0.4 : pathDimension.width * 0.21,
                                            width: isUnlocked ? pathDimension.width * 0.4 : pathDimension.width * 0.21,
                                        }}
                                        resizeMode="contain"
                                    />
                                </>
                            )}
                        </TouchableOpacity>
                    );
                })}
            </View>

            <Modal visible={!pathToTheCrownAchievmentsIntroClosedBefore} transparent={true} animationType="fade">
                <TouchableWithoutFeedback onPress={() => {setPathToTheCrownAchievmentsIntroClosedBefore(true)}}>
                    <View style={{
                        right: 0,
                        height: '100%',
                        left: 0,
                        justifyContent: 'center',
                        alignItems: 'center',
                        position: 'absolute',
                        top: 0,
                        width: '100%',
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    }}>
                        <PathToThePreviewOfScreens
                            pathToDimensionCron={pathDimension}
                            onPrPathPressTo={() => { setPathToTheCrownAchievmentsIntroClosedBefore(prev => !prev); console.log('Modal visibility:', !pathToTheCrownAchievmentsIntroClosedBefore); }}
                            pathToModalPrevContent={pathIntroductoryElementsPre[2]}
                        />
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        </SafeAreaView>
    );
};

export default PathToTheCrownAchievments;
