const SAVED_KEY = 'path_to_saved_places_in_storage';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect } from 'react';
import { fonts } from '../assets/fonts';
import LinearGradient from 'react-native-linear-gradient';
import {
    Share,
    Image,
    Pressable,
    Text,
    StyleSheet,
    View,
    TouchableOpacity,
} from 'react-native';

type pathPlaceOfFile = {
    pathToTheNameCrownPla: string;
    pathToTheCoordinatesCrownPla: {
        latitude: number;
        longitude: number;
    };
    pathToTheDescriptionCrownPla: string;
    pathToTheImageCrownPla: any;
    isTouchedPathPlaceFullNow: boolean;
    setTouchedPathPlaceFullNow: (value: boolean) => void;
};




interface PathToTheCronObjectProps {
    pathToDimensionCron: { width: number; height: number };
    touchedPathCronLocPl: pathPlaceOfFile | null;
    setPathToTheCornScreenForUser: (page: string) => void;
    isTouchedPathPlaceFullNow: boolean;
    setTouchedPathPlaceFullNow: (value: boolean) => void;
    setSavedPathTitlesOfLocs: (names: string[]) => void;
    savedPathTitlesOfLocs: string[];
    setReadNowPlace?: (place: any) => void;
}



const PathToTheCronObject: React.FC<PathToTheCronObjectProps> = ({
    setReadNowPlace,
    touchedPathCronLocPl,
    isTouchedPathPlaceFullNow,
    setTouchedPathPlaceFullNow,
    pathToDimensionCron,
    setSavedPathTitlesOfLocs,
}) => {
    const [isGuessedTrueOrFalse, setGuessedTrueOrFalse] = React.useState(false);
    const [isPathSavedCron, setPathSavedCron] = React.useState(false);



    const togglePathSaveLoc = async () => {
        if (!touchedPathCronLocPl) return;
        try {

            const pathSavedSome = await AsyncStorage.getItem(SAVED_KEY);

            let pathSavedArrOfSome: string[] = pathSavedSome ? JSON.parse(pathSavedSome) : [];

            if (isPathSavedCron)
                pathSavedArrOfSome = pathSavedArrOfSome.filter((name) => name !== touchedPathCronLocPl.pathToTheNameCrownPla);
            else {
                pathSavedArrOfSome.push(touchedPathCronLocPl.pathToTheNameCrownPla);
            }
            setSavedPathTitlesOfLocs(pathSavedArrOfSome);

            await AsyncStorage.setItem(SAVED_KEY, JSON.stringify(pathSavedArrOfSome));
            // Toggle the saved state
            setPathSavedCron(!isPathSavedCron);
        } catch { }
    };

    useEffect(() => {
        const checkPathSavedPlacesInStorage = async () => {

            if (!touchedPathCronLocPl) {
                return;
            }
            try {
                const pathSavedSome = await AsyncStorage.getItem(SAVED_KEY);
                if (pathSavedSome) {
                    const pathSavedArrOfSome = JSON.parse(pathSavedSome);
                    setPathSavedCron(pathSavedArrOfSome.includes(touchedPathCronLocPl.pathToTheNameCrownPla));
                } else setPathSavedCron(false);
            } catch {
                setPathSavedCron(false);
            }
        };

        checkPathSavedPlacesInStorage();

    }, [touchedPathCronLocPl]);

    const pathToTheLinearGradient = () => {
        return (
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
        );
    };

    const dynamicStyles = styles(pathToDimensionCron);

    return (
        <View style={{
            marginTop: pathToDimensionCron.height * 0.01,
            paddingHorizontal: pathToDimensionCron.width * 0.02619348,
            paddingVertical: pathToDimensionCron.height * 0.0160123,
            backgroundColor: '#070722',
            borderRadius: pathToDimensionCron.width * 0.080439,
            borderWidth: pathToDimensionCron.width * 0.010435,
            borderColor: '#BE9400',
            zIndex: 132,
            alignSelf: 'center',
            width: pathToDimensionCron.width * 0.930423,
        }}>
            {isTouchedPathPlaceFullNow && (
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    marginBottom: pathToDimensionCron.height * 0.01905243,
                }}>
                    <TouchableOpacity onPress={() => {
                        setTouchedPathPlaceFullNow(false);
                    }}>
                        <Image
                            source={require('../assets/images/pathToTheCroBack.png')}
                            style={{
                                width: pathToDimensionCron.height * 0.05,
                                height: pathToDimensionCron.height * 0.05,
                                alignSelf: 'center',
                            }}
                        />

                    </TouchableOpacity>
                    <Text style={{
                        fontFamily: fonts.montserratBold,
                        fontSize: pathToDimensionCron.width * 0.048,
                        color: '#FFD542',
                        textAlign: 'center',
                    }}>
                        {touchedPathCronLocPl?.pathToTheNameCrownPla}
                    </Text>

                    <Pressable
                        style={{
                            width: pathToDimensionCron.height * 0.05,
                            height: pathToDimensionCron.height * 0.05,
                            alignSelf: 'center',
                        }}
                    />
                </View>
            )}
            <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
            }}>
                <Image
                    source={touchedPathCronLocPl?.pathToTheImageCrownPla}
                    style={{
                        width: pathToDimensionCron.width * 0.3430345,
                        height: pathToDimensionCron.width * 0.3430345,
                        borderRadius: pathToDimensionCron.width * 0.0550432,
                    }}
                    resizeMode='cover'
                />

                <View style={{
                    flex: 1,
                    marginLeft: pathToDimensionCron.width * 0.016,
                }}>
                    {!isTouchedPathPlaceFullNow && (
                        <Text style={{
                            fontFamily: fonts.montserratBold,
                            fontSize: pathToDimensionCron.width * 0.048,
                            color: '#FFD542',
                            textAlign: 'center',
                        }}>
                            {touchedPathCronLocPl?.pathToTheNameCrownPla}
                        </Text>
                    )}

                    <Image
                        source={require('../assets/images/pathToThePinWithHomeIconImage.png')}
                        style={{
                            width: pathToDimensionCron.height * 0.04,
                            height: pathToDimensionCron.height * 0.04,
                            alignSelf: 'center',
                            marginTop: pathToDimensionCron.height * 0.01,
                        }}
                        resizeMode='contain'
                    />
                    <Text style={{
                        fontFamily: fonts.montserratRegular,
                        fontSize: pathToDimensionCron.width * 0.035,
                        textAlign: 'center',
                        color: 'white',
                        marginVertical: pathToDimensionCron.height * 0.01,
                    }} adjustsFontSizeToFit numberOfLines={1}>
                        {touchedPathCronLocPl?.pathToTheLocationCrownPla}
                    </Text>

                    {!isTouchedPathPlaceFullNow && (
                        <View style={{
                            flexDirection: 'row',
                            justifyContent: !isTouchedPathPlaceFullNow ? 'center' : 'space-between',
                            alignItems: 'center',
                            gap: pathToDimensionCron.width * 0.0210142,
                            width: '100%',
                            alignSelf: 'center',
                        }}>
                            <Pressable
                                style={[dynamicStyles.gradButtons, {
                                    width: pathToDimensionCron.height * 0.0570324,
                                }]}
                                onPress={togglePathSaveLoc}
                            >
                                {pathToTheLinearGradient()}
                                <Image
                                    source={
                                        isPathSavedCron
                                            ? require('../assets/images/fullPathToFavImage.png')
                                            : require('../assets/images/emptyPathToFavImage.png')
                                    }
                                    style={{
                                        width: pathToDimensionCron.width * 0.06880435,
                                        height: pathToDimensionCron.width * 0.06880435,
                                    }}
                                    resizeMode='contain'
                                />
                            </Pressable>

                            <TouchableOpacity style={[dynamicStyles.gradButtons, {
                                flex: 1,
                                alignSelf: 'center',
                            }]} onPress={() => {
                                setTouchedPathPlaceFullNow(true);
                                setReadNowPlace && setReadNowPlace(touchedPathCronLocPl);
                            }}>
                                {pathToTheLinearGradient()}
                                <Text style={{
                                    fontFamily: fonts.cormorantBold,
                                    fontSize: !isTouchedPathPlaceFullNow ? pathToDimensionCron.width * 0.061 : pathToDimensionCron.width * 0.05,
                                    color: '#fff',
                                    textAlign: 'center',
                                }}>
                                    READ
                                </Text>
                            </TouchableOpacity>

                            <Pressable style={[dynamicStyles.gradButtons, {
                                width: pathToDimensionCron.height * 0.0570324,
                            }]}>
                                {pathToTheLinearGradient()}
                                <Image
                                    source={require('../assets/images/pathToTheCroShare.png')}
                                    style={{
                                        width: pathToDimensionCron.width * 0.06880435,
                                        height: pathToDimensionCron.width * 0.06880435,
                                    }}
                                    resizeMode='contain'
                                />
                            </Pressable>
                        </View>
                    )}
                </View>
            </View>

            {isTouchedPathPlaceFullNow && (
                <View style={{
                    width: '100%',
                    justifyContent: 'center',
                    marginTop: pathToDimensionCron.height * 0.01905243,
                }}>
                    <Text style={{
                        fontFamily: fonts.montserratRegular,
                        fontSize: pathToDimensionCron.width * 0.035,
                        color: '#fff',
                        textAlign: 'left',
                    }}>
                        {touchedPathCronLocPl?.pathToTheDescriptionCrownPla}
                    </Text>

                    <Text style={{
                        fontFamily: fonts.montserratBold,
                        fontSize: pathToDimensionCron.width * 0.07,
                        color: '#FFD542',
                        textAlign: 'center',
                        marginVertical: pathToDimensionCron.height * 0.005,
                    }}>
                        Quiz
                    </Text>

                    <Text style={{
                        fontFamily: fonts.montserratRegular,
                        fontSize: pathToDimensionCron.width * 0.04,
                        color: '#fff',
                        textAlign: 'center',
                    }}>
                        {touchedPathCronLocPl?.pathToTheQuizCrownPla}
                    </Text>

                    <View style={{
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginTop: pathToDimensionCron.height * 0.02502342,
                        flexDirection: 'row',
                        gap: pathToDimensionCron.width * 0.0210142,
                        width: '80%',
                        alignSelf: 'center',
                        marginBottom: pathToDimensionCron.height * 0.03502342,
                    }}>
                        <TouchableOpacity style={[dynamicStyles.gradButtons, {
                            flex: 1,
                            alignSelf: 'center',
                            marginHorizontal: pathToDimensionCron.width * 0.02619348,
                            backgroundColor: isGuessedTrueOrFalse
                                ? (touchedPathCronLocPl?.isQuizTrueCrownPla ? '#006713' : '#6B0000')
                                : 'transparent',
                        }]} onPress={() => {
                            setGuessedTrueOrFalse(true);
                            setReadNowPlace && setReadNowPlace(touchedPathCronLocPl);
                        }}>
                            {!isGuessedTrueOrFalse && pathToTheLinearGradient()}
                            <Text style={{
                                fontFamily: fonts.cormorantBold,
                                fontSize: !isTouchedPathPlaceFullNow ? pathToDimensionCron.width * 0.061 : pathToDimensionCron.width * 0.05,
                                color: '#fff',
                                textAlign: 'center',
                            }}>
                                TRUE
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={[dynamicStyles.gradButtons, {
                            flex: 1,
                            alignSelf: 'center',
                            marginHorizontal: pathToDimensionCron.width * 0.02619348,
                            backgroundColor: isGuessedTrueOrFalse
                                ? (!touchedPathCronLocPl?.isQuizTrueCrownPla ? '#006713' : '#6B0000')
                                : 'transparent',
                        }]} onPress={() => {
                            setGuessedTrueOrFalse(true);
                            setReadNowPlace && setReadNowPlace(touchedPathCronLocPl);
                        }}>
                            {!isGuessedTrueOrFalse && pathToTheLinearGradient()}
                            <Text style={{
                                fontFamily: fonts.cormorantBold,
                                fontSize: !isTouchedPathPlaceFullNow ? pathToDimensionCron.width * 0.061 : pathToDimensionCron.width * 0.05,
                                color: '#fff',
                                textAlign: 'center',
                            }}>
                                FALSE
                            </Text>
                        </TouchableOpacity>

                    </View>

                    <View style={{
                        flexDirection: 'row',
                        justifyContent: !isTouchedPathPlaceFullNow ? 'center' : 'space-between',
                        alignItems: 'center',
                        gap: pathToDimensionCron.width * 0.0210142,
                        width: '100%',
                        alignSelf: 'center',
                        marginTop: pathToDimensionCron.height * 0.0210342,
                    }}>
                        <Pressable
                            style={[dynamicStyles.gradButtons, {
                                width: pathToDimensionCron.height * 0.0570324,
                            }]}
                            onPress={togglePathSaveLoc}
                        >
                            {pathToTheLinearGradient()}
                            <Image
                                source={
                                    isPathSavedCron
                                        ? require('../assets/images/fullPathToFavImage.png')
                                        : require('../assets/images/emptyPathToFavImage.png')
                                }
                                style={{
                                    width: pathToDimensionCron.width * 0.07,
                                    height: pathToDimensionCron.width * 0.07,
                                }}
                                resizeMode='contain'
                            />
                        </Pressable>

                        <TouchableOpacity style={[dynamicStyles.gradButtons, {
                            flex: 1,
                            alignSelf: 'center',
                            marginHorizontal: pathToDimensionCron.width * 0.02619348,
                        }]} onPress={() => {
                            setTouchedPathPlaceFullNow(kelPrev => !kelPrev);
                            setReadNowPlace && setReadNowPlace(touchedPathCronLocPl);
                        }}>
                            {pathToTheLinearGradient()}
                            <Text style={{
                                fontFamily: fonts.cormorantBold,
                                fontSize: !isTouchedPathPlaceFullNow ? pathToDimensionCron.width * 0.061 : pathToDimensionCron.width * 0.05,
                                color: '#fff',
                                textAlign: 'center',
                            }}>
                                I AM HERE
                            </Text>
                        </TouchableOpacity>

                        <Pressable style={[dynamicStyles.gradButtons, {
                            width: pathToDimensionCron.height * 0.0570324,
                        }]} onPress={() => {
                            Share.share({
                                message: `Do you know about ${touchedPathCronLocPl?.pathToTheNameCrownPla}? Or maybe you have already visited it and know which facts are true?`,
                            })
                        }}>
                            {pathToTheLinearGradient()}
                            <Image
                                source={require('../assets/images/pathToTheCroShare.png')}
                                style={{
                                    width: pathToDimensionCron.width * 0.07,
                                    height: pathToDimensionCron.width * 0.07,
                                }}
                                resizeMode='contain'
                            />
                        </Pressable>
                    </View>
                </View>


            )}
        </View>
    );
};

const styles = (pathToDimensionCron) => StyleSheet.create({
    gradButtons: {
        borderRadius: pathToDimensionCron.width * 0.050234,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: pathToDimensionCron.width * 0.0100423,
        borderColor: '#BE9400',
        overflow: 'hidden',
        height: pathToDimensionCron.height * 0.0570324,
    }
});

export default PathToTheCronObject;