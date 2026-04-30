import { colors, radius, spacing, typography } from '@/src/shared/theme';
import { FeedFilterValue } from '@/src/shared/types/common';
import { useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

type FeedFilterTabsProps = {
  value: FeedFilterValue;
  onChange: (value: FeedFilterValue) => void;
};

const TABS: Array<{ label: string; value: FeedFilterValue }> = [
  { label: 'Все', value: 'all' },
  { label: 'Бесплатные', value: 'free' },
  { label: 'Платные', value: 'paid' },
];

type TabItemProps = {
  label: string;
  value: FeedFilterValue;
  isActive: boolean;
  onPress: (value: FeedFilterValue) => void;
};

const TabItem = ({ label, value, isActive, onPress }: TabItemProps) => {
  const scale = useRef(new Animated.Value(1)).current;

  const animateIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
      speed: 30,
      bounciness: 0,
    }).start();
  };

  const animateOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 30,
      bounciness: 6,
    }).start();
  };

  return (
    <Animated.View style={{ flex: 1, transform: [{ scale }] }}>
      <Pressable
        onPress={() => onPress(value)}
        onPressIn={animateIn}
        onPressOut={animateOut}
        style={({ pressed }) => [
          styles.tab,
          isActive && styles.tabActive,
          pressed && !isActive && styles.tabPressed,
        ]}
      >
        {({ pressed }) => (
          <Text
            style={[
              styles.tabText,
              (pressed || isActive) && styles.tabTextActive,
            ]}
            numberOfLines={1}
          >
            {label}
          </Text>
        )}
      </Pressable>
    </Animated.View>
  );
};

export const FeedFilterTabs = ({ value, onChange }: FeedFilterTabsProps) => {
  return (
    <View style={styles.container}>
      {TABS.map((tab) => (
        <TabItem
          key={tab.value}
          label={tab.label}
          value={tab.value}
          isActive={tab.value === value}
          onPress={onChange}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    height: 38,
  },

  tab: {
    flex: 1,
    height: '100%',
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.sm,
  },

  tabActive: {
    backgroundColor: colors.button,
  },

  tabPressed: {
    backgroundColor: colors.buttonPressed,
  },

  tabText: {
    ...typography.postText,
    color: colors.textSecondary,
    fontFamily: 'Manrope_500Medium',
    fontSize: 13,
    lineHeight: 18,
  },

  tabTextActive: {
    color: colors.surface,
    fontFamily: 'Manrope_700Bold',
  },
});