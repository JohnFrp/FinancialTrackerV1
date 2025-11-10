import React from 'react';
import { StyleSheet } from 'react-native';
import { Portal, Dialog, Button, Paragraph } from 'react-native-paper';

export default function ConfirmDialog({ 
  visible, 
  title, 
  message, 
  onConfirm, 
  onCancel 
}) {
  return (
    <Portal>
      <Dialog visible={visible} onDismiss={onCancel}>
        <Dialog.Title>{title}</Dialog.Title>
        <Dialog.Content>
          <Paragraph>{message}</Paragraph>
        </Dialog.Content>
        <Dialog.Actions>
          <Button onPress={onCancel}>Cancel</Button>
          <Button onPress={onConfirm} mode="contained">Confirm</Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}
