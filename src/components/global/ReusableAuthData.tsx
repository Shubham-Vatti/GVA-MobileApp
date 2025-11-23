import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { getAuth } from '@react-native-firebase/auth';

const ReusableAuthData = () => {
  const auth = getAuth();
  return (
    <View>
      <Text>ReusableAuthData</Text>
    </View>
  );
};

export default ReusableAuthData;

const styles = StyleSheet.create({});
