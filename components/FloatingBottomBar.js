import React, { useEffect, useMemo, useRef, useState } from 'react';
import { View, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

const BASE_ICONS = ['home', 'search', 'chat', 'profile'];

const iconName = {
  home: 'home',
  search: 'search-outline',
  chat: 'chatbubble-outline',
  profile: 'person-outline',
};

const FloatingBottomBar = ({ activeTab }) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [barWidth, setBarWidth] = useState(0);
  const [selected, setSelected] = useState(activeTab || 'home');
  const sliderX = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (activeTab) {
      setSelected(activeTab);
    }
  }, [activeTab]);

  const slotWidth = useMemo(() => {
    if (!barWidth) {
      return 0;
    }
    return (barWidth - 20) / BASE_ICONS.length;
  }, [barWidth]);

  useEffect(() => {
    if (!slotWidth) {
      return;
    }
    const index = Math.max(BASE_ICONS.indexOf(selected), 0);
    const toValue = 10 + index * slotWidth + 3;
    Animated.spring(sliderX, {
      toValue,
      useNativeDriver: true,
      speed: 14,
      bounciness: 8,
    }).start();
  }, [selected, slotWidth, sliderX]);

  const onBasePress = (key) => {
    setSelected(key);

    if (key === 'home') {
      navigation.navigate('Home');
      return;
    }

    if (key === 'search') {
      navigation.navigate('Search');
      return;
    }

    if (key === 'chat') {
      navigation.navigate('Comment');
      return;
    }

    if (key === 'profile') {
      navigation.navigate('Profile');
    }
  };

  const onTwinklePress = () => {
    navigation.navigate('Twinkle');
  };

  return (
    <View style={[styles.wrapper, { bottom: insets.bottom + 8 }]}>
      <View style={styles.row}>
        <View style={styles.bar} onLayout={(e) => setBarWidth(e.nativeEvent.layout.width)}>
          {slotWidth > 0 && (
            <Animated.View
              style={[
                styles.slider,
                {
                  width: slotWidth - 6,
                  transform: [{ translateX: sliderX }],
                },
              ]}
            />
          )}

          {BASE_ICONS.map((key) => (
            <TouchableOpacity
              key={key}
              style={styles.iconButton}
              onPress={() => onBasePress(key)}
              activeOpacity={0.85}
            >
              <Ionicons
                name={iconName[key]}
                size={key === 'chat' ? 22 : 24}
                color={selected === key ? '#35F28C' : '#F2F4F8'}
              />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.twinkleButton} onPress={onTwinklePress} activeOpacity={0.9}>
          <Ionicons name="sparkles" size={24} color="#36F38F" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: 30,
    alignItems: 'center',
  },
  row: {
    width: '92%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bar: {
    flex: 1,
    height: 58,
    borderRadius: 29,
    backgroundColor: 'rgba(35, 36, 40, 0.88)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.28)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    overflow: 'hidden',
  },
  slider: {
    position: 'absolute',
    height: 44,
    top: 7,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.10)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
  },
  iconButton: {
    flex: 1,
    height: 56,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  twinkleButton: {
    width: 58,
    height: 58,
    borderRadius: 29,
    marginLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(20, 122, 78, 0.48)',
    borderWidth: 1,
    borderColor: 'rgba(143, 255, 197, 0.75)',
    shadowColor: '#2FFF90',
    shadowOpacity: 0.4,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
});

export default FloatingBottomBar;
