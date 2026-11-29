import { Roboto_400Regular } from '@expo-google-fonts/roboto/400Regular';
import { Roboto_500Medium } from '@expo-google-fonts/roboto/500Medium';
import { Roboto_700Bold } from '@expo-google-fonts/roboto/700Bold';
import { RobotoMono_400Regular } from '@expo-google-fonts/roboto-mono/400Regular';
import { RobotoMono_500Medium } from '@expo-google-fonts/roboto-mono/500Medium';

export const fontAssets = {
  Roboto_400Regular,
  Roboto_500Medium,
  Roboto_700Bold,
  RobotoMono_400Regular,
  RobotoMono_500Medium,
};

export type FontWeight = 'regular' | 'medium' | 'bold';

const sansFamilies: Record<FontWeight, keyof typeof fontAssets> = {
  regular: 'Roboto_400Regular',
  medium: 'Roboto_500Medium',
  bold: 'Roboto_700Bold',
};

const monoFamilies: Record<FontWeight, keyof typeof fontAssets> = {
  regular: 'RobotoMono_400Regular',
  medium: 'RobotoMono_500Medium',
  bold: 'RobotoMono_500Medium',
};

export function getFontFamily(weight: FontWeight = 'regular', mono = false) {
  return mono ? monoFamilies[weight] : sansFamilies[weight];
}
