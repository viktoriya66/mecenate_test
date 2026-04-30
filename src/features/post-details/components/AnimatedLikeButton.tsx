import { colors, spacing, typography } from '@/src/shared/theme';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

type AnimatedLikeButtonProps = {
  isLiked: boolean;
  likesCount: number;
  onPress: () => void;
  disabled?: boolean;
};

const AnimatedText = Animated.createAnimatedComponent(Animated.Text);
const AnimatedView = Animated.createAnimatedComponent(Animated.View);

export const AnimatedLikeButton = ({
  isLiked,
  likesCount,
  onPress,
  disabled = false,
}: AnimatedLikeButtonProps) => {
  const [liked, setLiked] = useState(false);//temp demo state
  const [count, setCount] = useState(likesCount);//temp demo state
  const iconScale = useSharedValue(1);
  const countScale = useSharedValue(1);

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  const animatedCountStyle = useAnimatedStyle(() => ({
    transform: [{ scale: countScale.value }],
  }));

  const handlePress = async () => {
    if (disabled) {
      return;
    }

    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    iconScale.value = withSequence(
      withTiming(1.18, { duration: 110 }),
      withSpring(1, {
        damping: 10,
        stiffness: 260,
      }),
    );

    countScale.value = withSequence(
      withTiming(1.12, { duration: 110 }),
      withSpring(1, {
        damping: 10,
        stiffness: 260,
      }),
    );

    const nextLiked = !liked;
    setLiked(nextLiked); 
    setCount((prev) => (nextLiked ? prev + 1 : prev - 1));

    onPress();
  };

  return (
    <Pressable onPress={handlePress} style={styles.button}>
      <AnimatedView style={animatedIconStyle}>
        <FontAwesome
          name={liked ? 'heart' : 'heart-o'}
          size={16}
          color={liked ? colors.actionBgLiked : colors.textSecondary}
        />
      </AnimatedView>

      <AnimatedText
        style={[
          styles.count,
          animatedCountStyle,
        ]}
      >
        {count}
      </AnimatedText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
  },
  count: {
    ...typography.caption,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },
  countActive: {
    color: colors.button,
  },
});