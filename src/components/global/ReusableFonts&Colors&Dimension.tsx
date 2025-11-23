import { Dimensions, PixelRatio } from 'react-native';

export const BlackColor: string = 'black';
export const WhiteColor: string = 'white';
export const LightGrayColor: string = '#F8F9FA';
export const PrimaryTextBlackColor: string = '#212529';
export const SecondaryTextBlackColor: string = '#6C757D';
export const SuccessTextColor: string = '#198754';
export const ErrorTextColor: string = '#DC3545';
export const LightBlackColor: string = 'rgba(0,0,0,0.2)';
export const GoldenColor: string = 'rgba(199,159,65,1)';

export const width = Dimensions.get('window').width;
export const height = Dimensions.get('window').height;

const fontScale = PixelRatio.getFontScale();
export const getFontSize = (size: number) => size / fontScale;

export const PoppinsLight: string = 'Poppins-Light';
export const PoppinsRegular: string = 'Poppins-Regular';
export const PoppinsMedium: string = 'Poppins-Medium';
export const PoppinsSemiBold: string = 'Poppins-SemiBold';
export const PoppinsBold: string = 'Poppins-Bold';
export const PoppinsExtraBold: string = 'Poppins-ExtraBold';
