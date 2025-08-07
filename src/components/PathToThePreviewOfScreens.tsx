import LinearGradient from 'react-native-linear-gradient';
import React from 'react';
import { Image, Text, TouchableOpacity, StyleSheet, View } from 'react-native';
import { fonts } from '../assets/fonts';

interface PathToThePreviewOfScreensProps {
    pathToDimensionCron: { width: number; height: number };
    onPrPathPressTo: () => void;
    pathToModalPrevContent: {
        id: number;
        introductoryTitlePath: string;
        introductoryDescriptionPath: string;
    }
}

const PathToThePreviewOfScreens: React.FC<PathToThePreviewOfScreensProps> = ({
    pathToModalPrevContent,
    onPrPathPressTo,
    pathToDimensionCron,
}) => {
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

    return (
        <View style={{
            paddingHorizontal: pathToDimensionCron.width * 0.02619348,

            backgroundColor: '#070722',
            borderRadius: pathToDimensionCron.width * 0.080439,
            borderWidth: pathToDimensionCron.width * 0.010435,
            alignItems: 'center',
            zIndex: 888,
            alignSelf: 'center',
            borderColor: '#BE9400',
            width: pathToDimensionCron.width * 0.951034242,
        }}>
            <View style={{
                width: '100%',
                flexDirection: 'row',
                paddingBottom: pathToDimensionCron.height * 0.0860123,
                justifyContent: 'space-between',
                alignItems: 'center',
            }}>
                <View style={{
                    width: pathToDimensionCron.width * 0.61,
                }}>
                    <Text style={{
                        fontFamily: fonts.montserratBold,
                        textAlign: 'center',
                        color: '#EFC949',
                        paddingHorizontal: pathToDimensionCron.width * 0.03,
                        marginTop: pathToDimensionCron.height * 0.05,
                        fontSize: pathToDimensionCron.width * 0.064023,
                    }}>
                        {pathToModalPrevContent.introductoryTitlePath}
                    </Text>
                    <Text style={{
                        paddingHorizontal: pathToDimensionCron.width * 0.03,
                        fontSize: pathToDimensionCron.width * 0.0370345,
                        color: '#fff',
                        marginTop: pathToDimensionCron.height * 0.05,
                        textAlign: 'center',
                        fontFamily: fonts.montserratRegular,
                    }}>
                        {pathToModalPrevContent.introductoryDescriptionPath }
                    </Text>
                </View>

                <Image
                    source={require('../assets/images/pathToTheCrowImageOfW.png')}
                    style={{
                        width: pathToDimensionCron.width * 0.35,
                        right: -pathToDimensionCron.width * 0.05,
                        position: 'absolute',
                        height: pathToDimensionCron.height * 0.35,
                        bottom: 0,
                    }}
                    resizeMode='contain'
                />
            </View>

            <TouchableOpacity style={{
                justifyContent: 'center',
                height: pathToDimensionCron.height * 0.08,
                borderRadius: pathToDimensionCron.width * 0.5,
                borderColor: '#BE9400',
                bottom: -pathToDimensionCron.height * 0.044,
                overflow: 'hidden',
                alignSelf: 'center',
                position: 'absolute',
                width: pathToDimensionCron.width * 0.4,
                alignItems: 'center',
                borderWidth: pathToDimensionCron.width * 0.00450432,
            }} onPress={onPrPathPressTo} activeOpacity={0.8}>
                {pathToTheLinearGradient()}
                <Text style={{
                    fontFamily: fonts.montserratBold,
                    fontSize: pathToDimensionCron.width * 0.064023,
                    color: 'white',
                    textAlign: 'center',
                }}>
                    GOT IT
                </Text>
            </TouchableOpacity>
        </View>
    );
};

export default PathToThePreviewOfScreens;