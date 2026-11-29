import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Keyboard, StyleSheet, View } from 'react-native';

import { Button, TextField } from '@/components/ui';
import { getErrorMessage } from '@/lib/api/api-error';
import { toast } from '@/lib/toast';

import { useLogin } from '../api/auth-mutations';
import { loginSchema, type LoginFormValues } from '../schemas/login-schema';

const defaultValues: LoginFormValues = {
  username: '',
  password: '',
};

export function LoginForm() {
  const login = useLogin();
  const { control, handleSubmit, setFocus } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const submit = handleSubmit((values) => {
    Keyboard.dismiss();
    login.mutate(values, {
      onError: (error) => toast.error(getErrorMessage(error)),
    });
  });

  return (
    <View style={styles.form}>
      <Controller
        control={control}
        name="username"
        render={({ field, fieldState }) => (
          <TextField
            ref={field.ref}
            label="Username"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            placeholder="Enter your username"
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="username"
            autoComplete="username"
            returnKeyType="next"
            submitBehavior="submit"
            editable={!login.isPending}
            onSubmitEditing={() => setFocus('password')}
            containerStyle={styles.usernameField}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <TextField
            ref={field.ref}
            label="Password"
            passwordToggle
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
            placeholder="Enter your password"
            autoCapitalize="none"
            autoCorrect={false}
            textContentType="password"
            autoComplete="password"
            returnKeyType="go"
            editable={!login.isPending}
            onSubmitEditing={() => submit()}
            containerStyle={styles.passwordField}
          />
        )}
      />
      <Button
        label="Login"
        size="lg"
        labelSize={18}
        loading={login.isPending}
        accessibilityHint="Signs in to your account"
        onPress={() => submit()}
        style={styles.submit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    alignSelf: 'stretch',
  },
  usernameField: {
    marginTop: 18,
  },
  passwordField: {
    marginTop: 14,
  },
  submit: {
    marginTop: 28,
    paddingVertical: 15,
    paddingHorizontal: 64,
  },
});
