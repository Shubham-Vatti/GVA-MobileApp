import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import SplashScreen from '../screens/auth/SplashScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screens/dashboard/HomeScreen';
import SignUpScreen from '../screens/auth/SignUpScreen';

export type RootAuthStack = {
  SplashScreen: undefined;
  LoginScreen: undefined;
  HomeScreen: undefined;
  SignUpScreen: undefined;
};

const Stack = createNativeStackNavigator();
const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false, presentation: 'transparentModal' }}
    >
      <Stack.Screen name="SplashScreen" component={SplashScreen} />
      <Stack.Screen name="LoginScreen" component={LoginScreen} />
      <Stack.Screen name="SignUpScreen" component={SignUpScreen} />
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
    </Stack.Navigator>
  );
};

export default AuthStack;

const styles = StyleSheet.create({});
