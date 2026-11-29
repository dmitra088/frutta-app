import { useState, type ReactNode, type Ref } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  type StyleProp,
  type TextInputInstance,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';

import { colors, getFontFamily, layout, radii } from '@/theme';

import { Icon } from './icon';
import { PressableOpacity } from './pressable-opacity';
import { Text } from './text';

export type TextFieldProps = Omit<TextInputProps, 'style'> & {
  label: string;
  error?: string;
  passwordToggle?: boolean;
  rightAccessory?: ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  ref?: Ref<TextInputInstance>;
};

export function TextField({
  label,
  error,
  passwordToggle = false,
  rightAccessory,
  containerStyle,
  secureTextEntry,
  onFocus,
  onBlur,
  ref,
  ...inputProps
}: TextFieldProps) {
  const [isFocused, setFocused] = useState(false);
  const [isSecretVisible, setSecretVisible] = useState(false);
  const isSecure = passwordToggle ? !isSecretVisible : secureTextEntry;
  const isMaskedValue = Boolean(isSecure) && Boolean(inputProps.value);

  return (
    <View style={[styles.container, containerStyle]}>
      <Text size={15} weight="medium" style={styles.label}>
        {label}
      </Text>
      <View style={[styles.field, isFocused && styles.fieldFocused, error && styles.fieldError]}>
        <TextInput
          ref={ref}
          accessibilityLabel={error ? `${label}, ${error}` : label}
          placeholderTextColor={colors.textMuted}
          selectionColor={colors.primary}
          cursorColor={colors.primary}
          secureTextEntry={isSecure}
          maxFontSizeMultiplier={1.3}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          style={[styles.input, isMaskedValue && styles.maskedInput]}
          {...inputProps}
        />
        {passwordToggle ? (
          <PressableOpacity
            accessibilityRole="button"
            accessibilityLabel={isSecretVisible ? 'Hide password' : 'Show password'}
            hitSlop={layout.hitSlop}
            onPress={() => setSecretVisible((visible) => !visible)}
          >
            <Icon name={isSecretVisible ? 'eye-off' : 'eye'} size={18} color="iconSoft" />
          </PressableOpacity>
        ) : (
          rightAccessory
        )}
      </View>
      {error ? (
        <Text size={12} color="danger" accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignSelf: 'stretch',
  },
  label: {
    paddingHorizontal: 6,
    paddingBottom: 6,
  },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radii.lg,
    paddingHorizontal: 18,
  },
  fieldFocused: {
    borderColor: colors.primary,
  },
  fieldError: {
    borderColor: colors.danger,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontFamily: getFontFamily('regular'),
    fontSize: 14,
    color: colors.text,
    includeFontPadding: false,
  },
  maskedInput: {
    letterSpacing: 2,
  },
  error: {
    paddingHorizontal: 6,
    paddingTop: 6,
  },
});
