import { colors, radius, spacing, typography } from '@/src/shared/theme';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import * as Haptics from 'expo-haptics';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

type ActionIconComponent = typeof FontAwesome | typeof MaterialCommunityIcons;

type ActionButtonProps = {
  IconComponent: ActionIconComponent;
  iconName: string;
  count: number;
  active?: boolean;
  isComment?: boolean;
  onPress: () => void;
};

const AnimatedText = Animated.createAnimatedComponent(Animated.Text);
const AnimatedView = Animated.createAnimatedComponent(Animated.View);

export const ActionButton = ({
  IconComponent,
  iconName,
  count,
  active = false,
  isComment = false,
  onPress,
}: ActionButtonProps) => {
  const iconScale = useSharedValue(1);
  const countScale = useSharedValue(1);

  const animatedIconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.value }],
  }));

  const animatedCountStyle = useAnimatedStyle(() => ({
    transform: [{ scale: countScale.value }],
  }));

  const handlePress = async (event: any) => {
    event.stopPropagation();

    if (!isComment) {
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
    }

    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.action,
        active && styles.actBgLiked,
        !isComment && pressed && !active && styles.actBgPressed,
        !isComment && pressed && active && styles.actBgLikedPressed,
      ]}
    >
      <AnimatedView style={animatedIconStyle}>
        <IconComponent
          name={iconName as never}
          size={16}
          color={active ? colors.surface : colors.textSecondary}
        />
      </AnimatedView>

      <AnimatedText
        style={[
          styles.actionText,
          active && styles.actTextLiked,
          animatedCountStyle,
        ]}
      >
        {count}
      </AnimatedText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.actionBg,
    height: 36,
    width: 63,
    borderRadius: radius.full,
    gap: spacing.xs,
  },

  actionText: {
    ...typography.caption,
    fontSize: 13,
    lineHeight: 18,
    color: colors.textSecondary,
  },

  actBgLiked: {
    backgroundColor: colors.actionBgLiked,
  },

  actTextLiked: {
    color: colors.actionLikedText,
  },

  actBgPressed: {
    backgroundColor: colors.actionBgPressed,
  },

  actBgLikedPressed: {
    backgroundColor: colors.actionBgLikedPressed,
  },
});