import { StyleSheet, View } from 'react-native';

import { ReadOnlyField } from '@/components/ui';

import type { UserProfile } from '../types';

type ProfileFieldsProps = {
  profile: UserProfile;
};

export function ProfileFields({ profile }: ProfileFieldsProps) {
  return (
    <View style={styles.fields}>
      <ReadOnlyField label="Email" value={profile.email} />
      <ReadOnlyField label="Phone" value={profile.phone} />
      <ReadOnlyField
        label="Delivery address"
        value={profile.deliveryAddress}
        valueLineHeight={20}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fields: {
    marginTop: 22,
    gap: 15,
  },
});
