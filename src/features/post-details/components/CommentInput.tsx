import { colors, radius, spacing, typography } from '@/src/shared/theme';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import SendIcon from '../../../../assets/icons/send.svg';

type CommentInputProps = {
  value: string;
  onChangeText: (value: string) => void;
  onSend: () => void;
  placeholder?: string;
  disabled?: boolean;
};

const AnimatedView = Animated.createAnimatedComponent(Animated.View);

export const CommentInput = ({
  value,
  onChangeText,
  onSend,
  placeholder = 'Ваш комментарий',
  disabled = false,
}: CommentInputProps) => {
  const isSendDisabled = disabled || !value.trim();

  const iconScale = useSharedValue(1);

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  const handleSendPress = async () => {
    if (isSendDisabled) {
      return;
    }

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    iconScale.value = withSequence(
      withTiming(0.92, { duration: 80 }),
      withSpring(1.08, {
        damping: 11,
        stiffness: 260,
      }),
      withSpring(1, {
        damping: 10,
        stiffness: 240,
      }),
    );

    onSend();
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputWrap}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={colors.textMuted}
          style={styles.input}
          multiline={false}
          returnKeyType="send"
          submitBehavior="submit"
          onSubmitEditing={handleSendPress}
        />
      </View>
      <Pressable
        onPress={handleSendPress}
        disabled={isSendDisabled}
        hitSlop={8}
        style={styles.sendButton}
      >
        {({ pressed }) => (
          <AnimatedView style={animatedIconStyle}>
            <SendIcon
              width={35}
              height={35}
              color={
                isSendDisabled
                  ? colors.buttonDisabled
                  : pressed
                    ? colors.buttonPressed
                    : colors.button
              }
            />
          </AnimatedView>
        )}
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 72
  },

  inputWrap: {
    flex: 1,
    minHeight: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.inputBorder,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },

  input: {
    ...typography.postText,
    color: colors.textPrimary,
    paddingVertical: 0,
    includeFontPadding: false,
    textAlignVertical: 'center'
  },

  sendButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});