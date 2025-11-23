import { Text, TouchableOpacity, View } from 'react-native';
import {
  BlackColor,
  getFontSize,
  GoldenColor,
  PoppinsMedium,
  PoppinsRegular,
  WhiteColor,
  width,
} from '../global/ReusableFonts&Colors&Dimension';
import React from 'react';
import Toast from 'react-native-toast-message';
import { Button, Dialog, Portal } from 'react-native-paper';

export type UiButtonProps = {
  txt: string;
};
export const UiButton: React.FC<UiButtonProps> = ({ txt }) => {
  return (
    <View
      style={{
        width: width * 0.88,
        backgroundColor: GoldenColor,
        padding: width * 0.02,
        borderRadius: width * 0.012,
      }}
    >
      <Text
        style={{
          color: WhiteColor,
          fontWeight: '700',
          fontSize: getFontSize(18),
          textAlign: 'center',
        }}
      >
        {txt}
      </Text>
    </View>
  );
};

type ShowSucessToastProps = {
  txt1?: string;
  txt2?: string;
};

export function ShowSucessToast({ txt1, txt2 }: ShowSucessToastProps): void {
  Toast.show({
    type: 'success',
    text1: txt1 || 'Success',
    text2: txt2,
  });
}

export function ShowInfoToast({ txt1, txt2 }: ShowSucessToastProps): void {
  Toast.show({
    type: 'info',
    text1: txt1 || 'Info',
    text2: txt2,
  });
}

export function ShowErrorToast({ txt1, txt2 }: ShowSucessToastProps): void {
  Toast.show({
    type: 'error',
    text1: txt1 || 'Error',
    text2: txt2,
  });
}

type DialogBoxAlertProps = {
  txt1?: string;
  txt2?: string;
  visible: boolean;
  hideDialog: () => void;
  OnPressOk: () => void;
};
export const DialogBoxAlert: React.FC<DialogBoxAlertProps> = ({
  visible,
  hideDialog,
  txt1,
  txt2,
  OnPressOk,
}) => {
  return (
    <Portal>
      <Dialog
        style={{ backgroundColor: WhiteColor }}
        visible={visible}
        onDismiss={hideDialog}
      >
        <Dialog.Title
          style={{
            fontFamily: PoppinsMedium,
            color: BlackColor,
            fontSize: getFontSize(22),
          }}
        >
          {txt1 || 'Alert'}
        </Dialog.Title>
        <Dialog.Content>
          <Text style={{ fontFamily: PoppinsRegular, color: BlackColor }}>
            {txt2}
          </Text>
        </Dialog.Content>
        <Dialog.Actions>
          <Button
            onPress={() => OnPressOk()}
            style={{}}
            textColor={GoldenColor}
          >
            ok
          </Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};
