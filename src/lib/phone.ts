import { Linking } from 'react-native';

import { toast } from './toast';

export async function openPhoneDialer(phoneNumber: string) {
  const url = `tel:${phoneNumber.replace(/[^\d+]/g, '')}`;
  try {
    await Linking.openURL(url);
  } catch {
    toast.error('Calling is not supported on this device.');
  }
}
