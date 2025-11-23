import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Alert,
  Button,
  TextInput,
} from 'react-native';
import Toast from 'react-native-toast-message';
import database from '@react-native-firebase/database';
import auth, { sendEmailVerification } from '@react-native-firebase/auth';
import React, { useEffect, useState } from 'react';
import { OtpInput } from 'react-native-otp-entry';
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithCredential,
  signInWithPhoneNumber,
} from '@react-native-firebase/auth';
import {
  BlackColor,
  getFontSize,
  GoldenColor,
  height,
  LightBlackColor,
  PoppinsMedium,
  PoppinsRegular,
  PrimaryTextBlackColor,
  SecondaryTextBlackColor,
  WhiteColor,
  width,
} from '../../components/global/ReusableFonts&Colors&Dimension';
import { MainContainer } from '../../components/ui/ReusableContainers';
import {
  DialogBoxAlert,
  ShowErrorToast,
  ShowSucessToast,
  UiButton,
} from '../../components/ui/UiComps';
import { RootAuthStack } from '../../navigators/AuthStack';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import AppLoadingScreen from '../../components/ui/AppLoadingScreen';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignUpScreen = () => {
  const [mobileNumber, setMobileNumber] = React.useState('');
  const [FullName, setFullName] = React.useState('');
  const [Email, setEmail] = React.useState('');
  const [Password, setPassword] = React.useState('');
  const [confirmPassword, setconfirmPassword] = React.useState('');
  const [dialogTitle, setDialogTitle] = useState('');
  const [dialogMessage, setDialogMessage] = useState('');
  const [loading, Setloading] = useState(false);
  const [visible, setVisible] = React.useState(false);

  const showDialog = () => setVisible(true);

  const hideDialog = () => setVisible(false);

  const navigation = useNavigation<NativeStackNavigationProp<RootAuthStack>>();

  const signUp = async () => {
    try {
      // Validation checks
      if (!FullName.trim()) {
        ShowErrorToast({ txt2: 'Please enter your full name' });
        return;
      }

      if (!mobileNumber.trim()) {
        ShowErrorToast({ txt2: 'Please enter your mobile number' });
        return;
      }

      // Basic mobile number validation (adjust based on your requirements)
      if (mobileNumber.length < 10) {
        ShowErrorToast({ txt2: 'Please enter a valid mobile number' });
        return;
      }

      if (!Email.trim()) {
        ShowErrorToast({ txt2: 'Please enter your email address' });
        return;
      }

      // Basic email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(Email)) {
        ShowErrorToast({ txt2: 'Please enter a valid email address' });
        return;
      }

      if (!Password) {
        ShowErrorToast({ txt2: 'Please enter a password' });
        return;
      }

      // Password strength validation (adjust requirements as needed)
      if (Password.length < 6) {
        ShowErrorToast({ txt2: 'Password must be at least 6 characters long' });
        return;
      }

      if (!confirmPassword) {
        ShowErrorToast({ txt2: 'Please confirm your password' });
        return;
      }

      if (Password !== confirmPassword) {
        ShowErrorToast({ txt2: 'Passwords do not match' });
        return;
      }

      Setloading(true);
      const userCredential = await auth().createUserWithEmailAndPassword(
        Email,
        Password,
      );

      await userCredential.user.updateProfile({
        displayName: FullName,
      });
      await sendEmailVerification(userCredential.user).then(res => {
        console.log('Email verification sent', res);
      });
      // Store user data in Realtime Database
      await database()
        .ref('/users/' + userCredential.user.uid)
        .set({
          uid: userCredential.user.uid,
          fullName: FullName,
          mobileNumber: mobileNumber,
          email: Email,
          password: Password,
          createdAt: new Date().toISOString(),
        });

      Setloading(true);
      setDialogTitle('Success');
      setDialogMessage('Account created successfully!');
      setVisible(true);
    } catch (error: unknown) {
      Setloading(false);
      let errorMessage = 'An error occurred during sign up';
      if (error instanceof Error) {
        errorMessage = error.message;
        console.log(error.message);
      } else {
        console.log(error);
      }
      ShowErrorToast({
        txt1: 'Error creating account',
        txt2: errorMessage,
      });
    }
  };

  const onPressOkFunc = (): void => {
    hideDialog();
    navigation.navigate('LoginScreen');
  };

  return (
    <SafeAreaView style={[MainContainer, { justifyContent: 'center' }]}>
      <View style={{ alignItems: 'center' }}>
        <Image
          source={require('../../assets/applogo.png')}
          style={{
            width: width * 0.4,
            height: width * 0.4,
            alignItems: 'center',
            alignSelf: 'center',
          }}
        />
        <View>
          <Text
            style={{
              fontFamily: PoppinsMedium,
              color: PrimaryTextBlackColor,
              fontSize: getFontSize(14),
            }}
          >
            Full Name :
          </Text>
          <TextInput
            placeholder="Enter your name"
            value={FullName}
            onChangeText={txt => setFullName(txt)}
            style={{
              borderColor: LightBlackColor,
              borderWidth: 1,
              width: width * 0.88,
              borderRadius: width * 0.012,
              color: PrimaryTextBlackColor,
              paddingHorizontal: width * 0.014,
            }}
            cursorColor={GoldenColor}
          />
        </View>
        <View style={{ marginTop: height * 0.02 }}>
          <Text
            style={{
              fontFamily: PoppinsMedium,
              color: PrimaryTextBlackColor,
              fontSize: getFontSize(14),
            }}
          >
            Mobile no :
          </Text>
          <TextInput
            value={mobileNumber}
            onChangeText={txt => setMobileNumber(txt)}
            placeholder="Enter your mobile no"
            style={{
              borderColor: LightBlackColor,
              borderWidth: 1,
              width: width * 0.88,
              borderRadius: width * 0.012,
              color: PrimaryTextBlackColor,
              paddingHorizontal: width * 0.014,
            }}
            keyboardType="phone-pad"
            maxLength={10}
            cursorColor={GoldenColor}
          />
        </View>
        <View style={{ marginTop: height * 0.02 }}>
          <Text
            style={{
              fontFamily: PoppinsMedium,
              color: PrimaryTextBlackColor,
              fontSize: getFontSize(14),
            }}
          >
            Email :
          </Text>
          <TextInput
            value={Email}
            onChangeText={txt => setEmail(txt)}
            placeholder="Enter your email id"
            style={{
              borderColor: LightBlackColor,
              borderWidth: 1,
              width: width * 0.88,
              borderRadius: width * 0.012,
              color: PrimaryTextBlackColor,
              paddingHorizontal: width * 0.014,
            }}
            keyboardType="email-address"
            cursorColor={GoldenColor}
            // maxLength={10}
          />
        </View>
        <View style={{ marginTop: height * 0.02 }}>
          <Text
            style={{
              fontFamily: PoppinsMedium,
              color: PrimaryTextBlackColor,
              fontSize: getFontSize(14),
            }}
          >
            Password :
          </Text>
          <TextInput
            value={Password}
            onChangeText={txt => setPassword(txt)}
            placeholder="Enter your password"
            style={{
              borderColor: LightBlackColor,
              borderWidth: 1,
              width: width * 0.88,
              borderRadius: width * 0.012,
              color: PrimaryTextBlackColor,
              paddingHorizontal: width * 0.014,
            }}
            cursorColor={GoldenColor}
          />
        </View>
        <View style={{ marginTop: height * 0.02 }}>
          <Text
            style={{
              fontFamily: PoppinsMedium,
              color: PrimaryTextBlackColor,
              fontSize: getFontSize(14),
            }}
          >
            Confirm Password :
          </Text>
          <TextInput
            value={confirmPassword}
            onChangeText={txt => setconfirmPassword(txt)}
            placeholder="Enter your password again"
            style={{
              borderColor: LightBlackColor,
              borderWidth: 1,
              width: width * 0.88,
              borderRadius: width * 0.012,
              color: PrimaryTextBlackColor,
              paddingHorizontal: width * 0.014,
            }}
            cursorColor={GoldenColor}
          />
        </View>
        <TouchableOpacity
          style={{ marginTop: height * 0.04 }}
          onPress={() => {
            signUp();
          }}
        >
          <UiButton txt="Sign up" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate('LoginScreen')}
        style={{
          position: 'absolute',
          bottom: width * 0.1,
          alignSelf: 'center',
        }}
      >
        <Text style={{ fontFamily: PoppinsMedium, color: GoldenColor }}>
          Login
        </Text>
      </TouchableOpacity>

      {(dialogTitle || dialogMessage) && (
        <DialogBoxAlert
          visible={visible}
          hideDialog={hideDialog}
          txt1={dialogTitle}
          txt2={dialogMessage}
          OnPressOk={onPressOkFunc}
        />
      )}
      {loading && <AppLoadingScreen />}
    </SafeAreaView>
  );
};

export default SignUpScreen;

const styles = StyleSheet.create({});
