import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

const FloatingBottomBar = ({ activeTab }) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();

  const goToHome = () => {
    if (activeTab !== 'Home') {
      navigation.navigate('Home');
    }
  };

  const goToTwinkle = () => {
    if (activeTab !== 'Twinkle') {
      navigation.navigate('Twinkle');
    }
  };

  return (
    <View style={[styles.wrapper, { bottom: insets.bottom + 8 }]}>
      <View style={styles.bar}>
        <TouchableOpacity
          onPress={goToHome}
          style={[styles.iconButton, styles.greenGlowButton]}
          activeOpacity={0.85}
        >
          <MaterialCommunityIcons
            name="home"
            size={22}
            color={activeTab === 'Home' ? '#88F4A1' : '#F2F4F8'}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton} activeOpacity={1}>
          <MaterialCommunityIcons name="magnify" size={22} color="#F2F4F8" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton} activeOpacity={1}>
          <MaterialCommunityIcons name="message-text-outline" size={21} color="#F2F4F8" />
        </TouchableOpacity>

        <TouchableOpacity style={styles.iconButton} activeOpacity={1}>
          <MaterialCommunityIcons name="account-circle-outline" size={22} color="#F2F4F8" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={goToTwinkle}
          style={[styles.iconButton, styles.greenGlowButton]}
          activeOpacity={0.9}
        >
          {activeTab === 'Twinkle' ? (
            <LinearGradient
              colors={['#8EF6A2', '#41CC79', '#1E9954']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.twinkleActiveBg}
            >
              <MaterialCommunityIcons name="star-four-points" size={18} color="#102916" />
            </LinearGradient>
          ) : (
            <MaterialCommunityIcons name="star-four-points" size={20} color="#F2F4F8" />
          )}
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
    alignItems: 'center',
    zIndex: 30,
  },
  bar: {
    width: '92%',
    minHeight: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(34, 34, 36, 0.92)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  iconButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greenGlowButton: {
    shadowColor: '#63E98C',
    shadowOpacity: 0.45,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
  twinkleActiveBg: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default FloatingBottomBar;
