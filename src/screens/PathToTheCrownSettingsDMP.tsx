type PathToTheCrownSettingsDMPProps = {
    pathVibroOfTheCroCity: boolean;
    pathSoundOfTheCroCity: boolean;
    handleToggleVibration: () => void;
    handleToggleSound: () => void;
};




import {
    Dimensions,
    Text,
    Switch,
    SafeAreaView,
    TouchableOpacity,
    Share,
    View,
} from 'react-native';




import { fonts } from '../assets/fonts';

import React from 'react';


const pathToDimensionCron = Dimensions.get('window');

const styles = {
    pathContainerCron: {
        alignItems: 'center',
        paddingVertical: pathToDimensionCron.height * 0.03160123,
        backgroundColor: '#070722',
        alignSelf: 'center',
        borderWidth: pathToDimensionCron.width * 0.010435,
        borderColor: '#BE9400',
        zIndex: 888,
        borderRadius: pathToDimensionCron.width * 0.080439,
        paddingHorizontal: pathToDimensionCron.width * 0.04,
        width: pathToDimensionCron.width * 0.951034242,
    },
    pathTitleCron: {
        marginBottom: pathToDimensionCron.height * 0.03, // Increased margin for better spacing
        fontSize: pathToDimensionCron.width * 0.05,
        marginLeft: '3.5%',
        color: '#fff',
        alignSelf: 'flex-start',
        fontFamily: fonts.montserratRegular,
    },
    pathSettingsBoxCron: {
        paddingHorizontal: pathToDimensionCron.width * 0.05,
        borderRadius: pathToDimensionCron.width * 0.05,
        backgroundColor: '#232349',
        paddingVertical: pathToDimensionCron.height * 0.01, // Increased padding for better spacing
        width: '93%',
    },
    pathSettingRowCron: {
        alignItems: 'center',
        borderBottomWidth: 1,
        paddingVertical: pathToDimensionCron.height * 0.01, // Increased margin for better spacing
        borderBottomColor: '#2b2b4c',
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    pathSettingTextCron: {
        color: '#fff',
        fontSize: pathToDimensionCron.width * 0.05,
        fontFamily: fonts.montserratRegular,
    },
    pathShareRowCron: {
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row',
        paddingTop: pathToDimensionCron.height * 0.01,
    },
    pathShareArrowCron: {
        color: '#EFC949',
        fontSize: pathToDimensionCron.width * 0.05,
        fontFamily: fonts.montserratBold,
    },
};

const PathToTheCrownSettingsDMP: React.FC<PathToTheCrownSettingsDMPProps> = ({
    handleToggleVibration,
    pathSoundOfTheCroCity,
    pathVibroOfTheCroCity,
    handleToggleSound,
}) => {
    const [localSoundState, setLocalSoundState] = React.useState(pathSoundOfTheCroCity);
    const [localVibrationState, setLocalVibrationState] = React.useState(pathVibroOfTheCroCity);

    React.useEffect(() => {
        setLocalSoundState(pathSoundOfTheCroCity); // Sync local state with props
    }, [pathSoundOfTheCroCity]);

    React.useEffect(() => {
        setLocalVibrationState(pathVibroOfTheCroCity); // Sync local state with props
    }, [pathVibroOfTheCroCity]);

    const handleSoundToggle = async () => {
        const newValue = !localSoundState;
        setLocalSoundState(newValue); // Update local state immediately
        await handleToggleSound(); // Sync with parent state and AsyncStorage
    };

    const handleVibrationToggle = async () => {
        const newValue = !localVibrationState;
        setLocalVibrationState(newValue); // Update local state immediately
        await handleToggleVibration(); // Sync with parent state and AsyncStorage
    };

    return (
        <SafeAreaView style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
        }}>
            <View style={styles.pathContainerCron}>
                <Text style={styles.pathTitleCron}>Settings</Text>

                <View style={styles.pathSettingsBoxCron}>
                    {/* Sound Setting */}
                    <View style={styles.pathSettingRowCron}>
                        <Text style={styles.pathSettingTextCron}>Sound</Text>
                        <Switch
                            thumbColor={localSoundState ? '#fff' : '#f4f3f4'}
                            onValueChange={handleSoundToggle}
                            trackColor={{ false: '#767577', true: '#34C759' }}
                            value={localSoundState}
                        />
                    </View>

                    {/* Vibration Setting */}
                    <View style={styles.pathSettingRowCron}>
                        <Text style={styles.pathSettingTextCron}>Vibration</Text>
                        <Switch
                            trackColor={{ false: '#767577', true: '#34C759' }}
                            value={localVibrationState}
                            onValueChange={handleVibrationToggle}
                            thumbColor={localVibrationState ? '#fff' : '#f4f3f4'}
                        />
                    </View>

                    {/* Share App */}
                    <TouchableOpacity
                        style={styles.pathShareRowCron}
                        onPress={() => {
                            Share.share({
                                message: 'Install Path to the Crown now and enjoy forever!',
                            });
                        }}
                    >
                        <Text style={styles.pathSettingTextCron}>Share App</Text>
                        <Text style={styles.pathShareArrowCron}>{'>'}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
};

export default PathToTheCrownSettingsDMP;
