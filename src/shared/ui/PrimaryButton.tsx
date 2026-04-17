import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing, typography } from '../theme';

type PrimaryButtonProps = {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
};

export const PrimaryButton = ({
  title,
  onPress,
  disabled = false,
}: PrimaryButtonProps) => {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        pressed && !disabled && styles.buttonPressed,
        disabled && styles.buttonDisabled,
      ]}
    >
      {({ pressed }) => (
        <Text
          style={[
            styles.title,
            pressed && !disabled && styles.titlePressed,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    height: 42,
    width: '100%',
    borderRadius: radius.md,
    backgroundColor: colors.button,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.sm,
  },
  buttonPressed: {
    backgroundColor: colors.buttonPressed,
    transform: [{ scale: 0.98 }],
  },
  buttonDisabled: {
    backgroundColor: colors.buttonDisabled,
  },
  title: {
    ...typography.button,
    color: colors.surface,
  },
  titlePressed: {
    color: colors.buttonTextPressed,
  },
});