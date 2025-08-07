import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Animated,
} from 'react-native';
import pathToTheAchievments from '../assets/pathToTheAchievments.json'; // Import JSON file

type PathAchievmentData = {
  pathTitleToThe: string;
  pathDescriptionToThe: string;
  pathConditionToThe: string;
  pathUnlockedToThe: boolean;
};

const PathToTheInterestingAchievments: React.FC = () => {
  const [pathAchievmentsListToThe, setPathAchievmentsListToThe] = useState<PathAchievmentData[]>([]);
  const [pathSelectedAchievmentTo, setPathSelectedAchievmentTo] = useState<PathAchievmentData | null>(null);
  const [pathDetailsVisibleToThe, setPathDetailsVisibleToThe] = useState(false);
  const pathDetailsAnimationToThe = new Animated.Value(0);

  useEffect(() => {
    // Load achievements from JSON
    const loadPathAchievmentsToThe = () => {
      const formattedAchievments = pathToTheAchievments.achievements.map((achievment) => ({
        pathTitleToThe: achievment.title,
        pathDescriptionToThe: achievment.description,
        pathConditionToThe: achievment.condition,
        pathUnlockedToThe: achievment.unlocked,
      }));
      setPathAchievmentsListToThe(formattedAchievments);
    };

    loadPathAchievmentsToThe();
  }, []);

  const handlePathAchievmentPressToThe = (achievment: PathAchievmentData) => {
    setPathSelectedAchievmentTo(achievment);
    setPathDetailsVisibleToThe(true);
    Animated.timing(pathDetailsAnimationToThe, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closePathDetailsToThe = () => {
    Animated.timing(pathDetailsAnimationToThe, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      setPathDetailsVisibleToThe(false);
      setPathSelectedAchievmentTo(null);
    });
  };

  return (
    <View style={styles.pathContainerToThe}>
      <Text style={styles.pathHeaderToThe}>Achievements</Text>
      <ScrollView contentContainerStyle={styles.pathScrollContainerToThe}>
        {pathAchievmentsListToThe.map((achievment, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.pathAchievmentCardToThe,
              achievment.pathUnlockedToThe
                ? styles.pathAchievmentUnlockedToThe
                : styles.pathAchievmentLockedToThe,
            ]}
            onPress={() => handlePathAchievmentPressToThe(achievment)}
          >
            <Text style={styles.pathAchievmentTitleToThe}>
              {achievment.pathTitleToThe}
            </Text>
            <Text style={styles.pathAchievmentConditionToThe}>
              {achievment.pathConditionToThe}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {pathDetailsVisibleToThe && pathSelectedAchievmentTo && (
        <Animated.View
          style={[
            styles.pathDetailsContainerToThe,
            {
              opacity: pathDetailsAnimationToThe,
              transform: [
                {
                  translateY: pathDetailsAnimationToThe.interpolate({
                    inputRange: [0, 1],
                    outputRange: [300, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <Text style={styles.pathDetailsTitleToThe}>
            {pathToTheAchievments[0].title}
          </Text>
          <Text style={styles.pathDetailsDescriptionToThe}>
            {pathSelectedAchievmentTo.pathDescriptionToThe}
          </Text>
          <Text style={styles.pathDetailsConditionToThe}>
            {pathSelectedAchievmentTo.pathConditionToThe}
          </Text>
          <TouchableOpacity
            style={styles.pathCloseButtonToThe}
            onPress={closePathDetailsToThe}
          >
            <Text style={styles.pathCloseButtonTextToThe}>Close</Text>
          </TouchableOpacity>
        </Animated.View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  pathContainerToThe: {
    flex: 1,
    backgroundColor: '#1E1E2C',
    padding: 20,
  },
  pathHeaderToThe: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 20,
    textAlign: 'center',
  },
  pathScrollContainerToThe: {
    paddingBottom: 20,
  },
  pathAchievmentCardToThe: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 2,
  },
  pathAchievmentUnlockedToThe: {
    backgroundColor: '#2E8B57',
    borderColor: '#3CB371',
  },
  pathAchievmentLockedToThe: {
    backgroundColor: '#8B0000',
    borderColor: '#FF4500',
  },
  pathAchievmentTitleToThe: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  pathAchievmentConditionToThe: {
    fontSize: 14,
    color: '#D3D3D3',
    marginTop: 5,
  },
  pathDetailsContainerToThe: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#2C2C3E',
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    elevation: 10,
  },
  pathDetailsTitleToThe: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFD700',
    marginBottom: 10,
  },
  pathDetailsDescriptionToThe: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 10,
  },
  pathDetailsConditionToThe: {
    fontSize: 14,
    color: '#D3D3D3',
    marginBottom: 20,
  },
  pathCloseButtonToThe: {
    backgroundColor: '#FF4500',
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  pathCloseButtonTextToThe: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default PathToTheInterestingAchievments;
