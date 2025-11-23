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
import auth from '@react-native-firebase/auth';
// import { TextInput } from 'react-native-paper';
import {
  GoogleSignin,
  GoogleSigninButton,
} from '@react-native-google-signin/google-signin';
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
import { ShowErrorToast, UiButton } from '../../components/ui/UiComps';
import { RootAuthStack } from '../../navigators/AuthStack';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import AppLoadingScreen from '../../components/ui/AppLoadingScreen';
import { SafeAreaView } from 'react-native-safe-area-context';

const LoginScreen = () => {
  const [mobileNumber, setMobileNumber] = React.useState('');
  const [Email, setEmail] = React.useState('');
  const [Password, setPassword] = React.useState('');
  const [loading, Setloading] = useState(false);
  const navigation = useNavigation<NativeStackNavigationProp<RootAuthStack>>();

  GoogleSignin.configure({
    webClientId:
      '1749027751-20uqp6he21biism7v7k97k8vcgqm31je.apps.googleusercontent.com',
  });

  async function onGoogleButtonPress() {
    Setloading(true);
    // Check if your device supports Google Play
    await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
    // Get the users ID token
    const signInResult = await GoogleSignin.signIn();

    // Try the new style of google-sign in result, from v13+ of that module
    let idToken = signInResult.data?.idToken;
    if (!idToken) {
      // if you are using older versions of google-signin, try old style result
      idToken = signInResult.data?.idToken;
    }
    if (!idToken) {
      throw new Error('No ID token found');
    }

    // Create a Google credential with the token
    const googleCredential = GoogleAuthProvider.credential(
      signInResult.data?.idToken,
    );

    // Sign-in the user with the credential
    return signInWithCredential(getAuth(), googleCredential);
  }

  const handleEmailSignIn = async () => {
    // Basic validation
    if (!Email || !Password) {
      ShowErrorToast({
        txt1: 'Error',
        txt2: 'Please enter both email and password',
      });
      return;
    }

    if (!isValidEmail(Email)) {
      ShowErrorToast({
        txt1: 'Error',
        txt2: 'Please enter a valid email address',
      });
      return;
    }

    try {
      Setloading(true);

      // Sign in with email and password
      const userCredential = await auth().signInWithEmailAndPassword(
        Email,
        Password,
      );

      console.log('User signed in:', userCredential.user);
      // Navigation will likely be handled by your auth state listener
    } catch (error: any) {
      console.log('Email Sign-In Error:', error);

      // Handle specific Firebase auth errors
      let errorMessage = 'Sign-in failed. Please try again.';

      switch (error.code) {
        case 'auth/invalid-email':
          errorMessage = 'Invalid email address.';
          break;
        case 'auth/user-disabled':
          errorMessage = 'This account has been disabled.';
          break;
        case 'auth/user-not-found':
          errorMessage = 'No account found with this email.';
          break;
        case 'auth/wrong-password':
          errorMessage = 'Incorrect password.';
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many failed attempts. Please try again later.';
          break;
        case 'auth/network-request-failed':
          errorMessage = 'Network error. Please check your connection.';
          break;
        case 'auth/invalid-credential':
          errorMessage = 'Invalid credentials. Please try again.';
          break;
        default:
          errorMessage = error.message || 'Sign-in failed.';
      }

      ShowErrorToast({
        txt1: 'Error in Login account',
        txt2: errorMessage,
      });
    } finally {
      Setloading(false);
    }
  };

  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleForgotPassword = () => {
    if (!Email) {
      Alert.alert('Error', 'Please enter your email address first');
      return;
    }

    Alert.alert('Reset Password', `Send password reset email to ${Email}?`, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Send',
        style: 'default',
        onPress: async () => {
          try {
            await auth().sendPasswordResetEmail(Email);
            Alert.alert('Success', 'Password reset email sent!');
          } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to send reset email');
          }
        },
      },
    ]);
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
        <TouchableOpacity
          style={{
            alignSelf: 'flex-end',
            right: width * 0.06,
            marginTop: width * 0.02,
          }}
        >
          <Text
            style={{
              color: SecondaryTextBlackColor,
              fontFamily: PoppinsRegular,
            }}
          >
            Forgot your password ?
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={{ marginTop: height * 0.04 }}
          onPress={() => handleEmailSignIn()}
        >
          <UiButton txt="Login" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => {
          navigation.navigate('SignUpScreen');
        }}
        style={{
          position: 'absolute',
          bottom: width * 0.1,
          alignSelf: 'center',
        }}
      >
        <Text style={{ fontFamily: PoppinsMedium, color: GoldenColor }}>
          Sign up
        </Text>
      </TouchableOpacity>
      {loading && <AppLoadingScreen />}
    </SafeAreaView>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({});
