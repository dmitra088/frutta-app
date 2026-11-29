import { Linking } from 'react-native';

import { toast } from '@/lib/toast';

export async function openEmailComposer(email: string) {
  try {
    await Linking.openURL(`mailto:${email}`);
  } catch {
    toast.error('No email app is set up on this device.');
  }
}
