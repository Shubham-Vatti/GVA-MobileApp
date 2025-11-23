import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootAuthStack } from '../../navigators/AuthStack';
import { MainContainer } from '../../components/ui/ReusableContainers';
import { WhiteColor } from '../../components/global/ReusableFonts&Colors&Dimension';

const HomeScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<RootAuthStack>>();
  return (
    <SafeAreaView style={MainContainer}>
      <Text style={{ color: WhiteColor }}>HomeScreen</Text>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({});
