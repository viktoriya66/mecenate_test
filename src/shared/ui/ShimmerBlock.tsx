import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useRef } from 'react';
import {
    Animated,
    Easing,
    StyleProp,
    StyleSheet,
    View,
    ViewStyle,
} from 'react-native';
import { colors } from '../theme';

type ShimmerBlockProps = {
  style?: StyleProp<ViewStyle>;
};

const AnimatedGradient = Animated.createAnimatedComponent(LinearGradient);

export const ShimmerBlock = ({ style }: ShimmerBlockProps) => {
  const translateX = useRef(new Animated.Value(-220)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(translateX, {
        toValue: 220,
        duration: 1200,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [translateX]);

  return (
    <View style={[styles.base, style]}>
      <AnimatedGradient
        colors={[
          'rgba(255,255,255,0)',
          'rgba(255,255,255,0.55)',
          'rgba(255,255,255,0)',
        ]}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={[
          styles.shimmer,
          {
            transform: [{ translateX }],
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    backgroundColor: colors.skeleton,
  },
  shimmer: {
    ...StyleSheet.absoluteFillObject,
    width: '45%',
  },
});