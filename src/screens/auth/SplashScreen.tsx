import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';
import React, { useEffect } from 'react';
import { MainContainer } from '../../components/ui/ReusableContainers';
import {
  BlackColor,
  getFontSize,
  GoldenColor,
  height,
  PoppinsExtraBold,
  width,
} from '../../components/global/ReusableFonts&Colors&Dimension';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import { RootAuthStack } from '../../navigators/AuthStack';
import LottieView from 'lottie-react-native';

const SplashScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootAuthStack>>();

  useEffect(() => {
    const auth = getAuth();
    let mounted = true;
    let timeoutId: ReturnType<typeof setTimeout>;

    const checkAuth = () => {
      onAuthStateChanged(auth, user => {
        if (!mounted) return;

        timeoutId = setTimeout(() => {
          if (user) {
            console.log('User is signed in:', user.email);
            // navigation.navigate('HomeScreen');
            navigation.navigate('LoginScreen');
          } else {
            console.log('No user signed in');
            navigation.navigate('LoginScreen');
          }
        }, 1600);
      });
    };

    checkAuth();

    return () => {
      mounted = false;
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, []);

  return (
    <View style={[styles.container, MainContainer]}>
      <Image source={require('../../assets/applogo.png')} style={styles.logo} />
      <Text style={styles.companyName}>Garuda Vega Associates</Text>
      <LottieView
        source={require('../../assets/eAVc1utoAq.json')}
        style={{ width: width, height: width * 0.55 }}
        resizeMode={'contain'}
        autoPlay
        loop
      />
    </View>
  );
};

export default SplashScreen;

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F9FA', // Light background for clean look
  },
  content: {
    // flexDirection: 'row',
    // alignItems: 'center',
    // justifyContent: 'center',
    // marginBottom: height * 0.05,
  },
  logo: {
    width: width * 0.28,
    height: width * 0.28,
    resizeMode: 'contain',
    // marginRight: width * 0.04,
  },
  companyName: {
    color: BlackColor,
    textTransform: 'uppercase',
    fontSize: getFontSize(28),
    letterSpacing: 1.2,
    lineHeight: getFontSize(34), // Better line spacing
    textShadowColor: 'rgba(199, 159, 65, 0.6)', // Subtle gold shadow
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
    fontFamily: PoppinsExtraBold,
    textAlign: 'center',
  },
});
