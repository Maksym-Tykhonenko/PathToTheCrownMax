import PathToThePreviewOfScreens from '../components/PathToThePreviewOfScreens';
import { ScrollView } from 'react-native-gesture-handler';
import { pathIntroductoryElementsPre } from '../components/pathIntroductoryElementsPre';
import PathToTheCronObject from '../components/PathToTheCronObject';

import { fonts } from '../assets/fonts';
import { pathToTheCrownPlacesD } from '../assets/pathToTheCrownPlacesD';
import React, { useState, useRef } from 'react';
import {
    View,
    Modal,
    Image,
    Dimensions,
    SafeAreaView,
    TouchableOpacity,
    Text,
    TouchableWithoutFeedback,
} from 'react-native';

type PathToTheCrownPlacesDMPProps = {
    setSavedPathTitlesOfLocs: (names: string[]) => void;
    setPathToTheCornScreenForUser: (page: string) => void;
    setTouchedPathPlaceFullNow: (value: boolean) => void;
    savedPathTitlesOfLocs: string[];
    isTouchedPathPlaceFullNow: boolean;
    pathToTheCornScreenForUser: string;
};

const PathToTheCrownPlacesDMP: React.FC<PathToTheCrownPlacesDMPProps> = ({
    setPathToTheCornScreenForUser,
    setTouchedPathPlaceFullNow,
    savedPathTitlesOfLocs,
    setSavedPathTitlesOfLocs,
    isTouchedPathPlaceFullNow,
}) => {
    const [pathToTheCrownPlacesIntroClosedBefore, setPathToTheCrownPlacesIntroClosedBefore] = useState(false);
    const [pathToPlacesCategoryNow, setPathToPlacesCategoryNow] = useState('All');
    const pathBottomPadding = 0.1702340
    const pathToDimensionCron = Dimensions.get('window');
    const [readNowPlace, setReadNowPlace] = useState<any>(null);
    const scrollRef = useRef<ScrollView>(null);


    // Фільтрування локацій відповідно до вибраної категорії
    const pathPlacesShowCronUser = pathToTheCrownPlacesD.filter(loc => {
        if (pathToPlacesCategoryNow === 'Favorites') {
            return savedPathTitlesOfLocs.includes(loc.pathToTheNameCrownPla); // Збережені локації
        } else if (pathToPlacesCategoryNow === 'Unmarked') {
            return !savedPathTitlesOfLocs.includes(loc.pathToTheNameCrownPla); // Незбережені локації
        }
        return true; // Усі локації
    });

    return (
        <View style={{ flex: 1 }}>
            <SafeAreaView style={{
                width: '100%',
            }}>
                <View style={{
                    justifyContent: 'space-between',
                    flexDirection: 'row',
                    alignSelf: 'center',
                    width: pathToDimensionCron.width * 0.8990423234,
                    marginBottom: pathToDimensionCron.height * 0.01,
                }}>
                    {['All', 'Favorites', 'Unmarked'].map((item, index) => (
                        <TouchableOpacity key={index} onPress={() => {
                            scrollRef.current?.scrollTo({ y: 0, animated: true }); // Скролимо до початку
                            setPathToPlacesCategoryNow(item); // Змінюємо категорію
                        }}>
                            <Text style={{
                                textAlign: 'center',
                                fontSize: pathToDimensionCron.width * 0.057,
                                color: pathToPlacesCategoryNow === item ? '#BE9400' : '#fff',
                                fontFamily: fonts.montserratBold,
                            }}>
                                {item}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </SafeAreaView>
            {
                pathPlacesShowCronUser.length === 0 && (
                    <View style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        borderColor: '#BE9400',
                        paddingHorizontal: pathToDimensionCron.width * 0.02619348,
                        paddingVertical: pathToDimensionCron.height * 0.0160123,
                        alignItems: 'center',
                        borderRadius: pathToDimensionCron.width * 0.080439,
                        borderWidth: pathToDimensionCron.width * 0.010435,
                        backgroundColor: '#070722',
                        zIndex: 888,
                        alignSelf: 'center',
                        width: pathToDimensionCron.width * 0.951034242,
                        marginTop: pathToDimensionCron.height * 0.05,
                    }}>
                        <View style={{
                            width: pathToDimensionCron.width * 0.61,
                        }}>
                            <Text style={{
                                paddingHorizontal: pathToDimensionCron.width * 0.03,
                                fontSize: pathToDimensionCron.width * 0.0440345,
                                marginTop: pathToDimensionCron.height * 0.05,
                                color: '#fff',
                                textAlign: 'center',
                                fontFamily: fonts.montserratRegular,
                            }}>
                                {`You haven’t ${pathToPlacesCategoryNow === 'Unmarked' ? 'un' : ''}saved any favorites yet.\nMark a location to keep it close — your golden trail starts with one pin.`}
                            </Text>
                            <Image
                                source={require('../assets/images/emptyPathToFavImage.png')}
                                style={{
                                    marginTop: pathToDimensionCron.height * 0.05,
                                    height: pathToDimensionCron.width * 0.35,
                                    alignSelf: 'center',
                                    width: pathToDimensionCron.width * 0.35,
                                }}
                                resizeMode='contain'
                            />
                        </View>

                        <Image
                            source={require('../assets/images/pathToTheCrowImageOfW.png')}
                            style={{
                                right: 0,
                                height: pathToDimensionCron.height * 0.35,
                                position: 'absolute',
                                width: pathToDimensionCron.width * 0.35,
                                bottom: 0,
                            }}
                            resizeMode='contain'
                        />
                    </View>
                )
            }
            <ScrollView
                showsVerticalScrollIndicator={false}
                style={{ flex: 1 }}
                ref={scrollRef}
                contentContainerStyle={{
                    paddingBottom: pathToDimensionCron.height * 1.1231902 - pathToDimensionCron.height * pathBottomPadding,
                }}
            >
                {isTouchedPathPlaceFullNow && readNowPlace ? (
                    <PathToTheCronObject
                        setReadNowPlace={setReadNowPlace}
                        pathToDimensionCron={pathToDimensionCron}
                        setSavedPathTitlesOfLocs={setSavedPathTitlesOfLocs}
                        savedPathTitlesOfLocs={savedPathTitlesOfLocs}
                        isTouchedPathPlaceFullNow={isTouchedPathPlaceFullNow}
                        setTouchedPathPlaceFullNow={setTouchedPathPlaceFullNow}
                        touchedPathCronLocPl={readNowPlace}
                        setPathToTheCornScreenForUser={setPathToTheCornScreenForUser}
                    />
                ) : (
                    pathPlacesShowCronUser.map((pathPlace, index) => (
                        <PathToTheCronObject
                            setReadNowPlace={setReadNowPlace}
                            pathToDimensionCron={pathToDimensionCron}
                            touchedPathCronLocPl={pathPlace}
                            setTouchedPathPlaceFullNow={setTouchedPathPlaceFullNow}
                            isTouchedPathPlaceFullNow={isTouchedPathPlaceFullNow}
                            key={index}
                            setSavedPathTitlesOfLocs={setSavedPathTitlesOfLocs}
                            savedPathTitlesOfLocs={savedPathTitlesOfLocs}
                            setPathToTheCornScreenForUser={setPathToTheCornScreenForUser}
                        />
                    ))
                )}
            </ScrollView>

            <Modal visible={!pathToTheCrownPlacesIntroClosedBefore} transparent={true} animationType="fade">
                <TouchableWithoutFeedback onPress={() => {
                    setPathToTheCrownPlacesIntroClosedBefore(true);
                }}>
                    <View style={{
                        bottom: 0,
                        height: '100%',
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        left: 0,
                        justifyContent: 'center',
                        alignItems: 'center',
                        top: 0,
                        position: 'absolute',
                        width: '100%',
                        right: 0,
                    }}>
                        <PathToThePreviewOfScreens
                            pathToModalPrevContent={pathIntroductoryElementsPre[0]}
                            onPrPathPressTo={() => { setPathToTheCrownPlacesIntroClosedBefore(true) }}
                            pathToDimensionCron={pathToDimensionCron}
                        />
                    </View>
                </TouchableWithoutFeedback>
            </Modal>
        </View >
    );
};

export default PathToTheCrownPlacesDMP;
