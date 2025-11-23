import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import {
  BlackColor,
  getFontSize,
  GoldenColor,
  height,
  WhiteColor,
  width,
} from '../global/ReusableFonts&Colors&Dimension';
import LottieView from 'lottie-react-native';

const AppLoadingScreen = () => {
  return (
    <View
      style={{
        backgroundColor: 'rgba(0,0,0,0.4)',
        height: height,
        width: width,
        position: 'absolute',
        justifyContent: 'center',
        zIndex: 1000,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          // alignSelf: 'center',
          backgroundColor: WhiteColor,
          alignItems: 'center',
          // width: width * 0.5,
          alignSelf: 'center',
          padding: width * 0.04,
          borderRadius: width * 0.02,
          justifyContent: 'space-evenly',
          // height: height * 0.1,
        }}
      >
        <ActivityIndicator color={GoldenColor} size={'large'} />
        <Text
          style={{
            fontFamily: 'Poppins-Medium',
            color: BlackColor,
            marginLeft: width * 0.02,
            fontSize: getFontSize(16),
            letterSpacing: 1.2,
          }}
        >
          Loading...
        </Text>
      </View>
    </View>
  );
};

export default AppLoadingScreen;

const styles = StyleSheet.create({});
