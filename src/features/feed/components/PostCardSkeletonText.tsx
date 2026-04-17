import { colors, radius, spacing } from '@/src/shared/theme';
import { StyleSheet, View } from 'react-native';

export const PostCardSkeletonText = () => {
  return (
    <View>
      <View style={styles.titleSkeleton} />
      <View style={styles.textSkeleton} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.lg,
    paddingRight: spacing.lg,
    paddingBottom: spacing.lg,
    paddingLeft: spacing.lg,
  },
  titleSkeleton: {
    height: 26,
    width: 164,
    borderRadius: radius.full,
    backgroundColor: colors.skeleton,
    marginVertical: spacing.sm,
  },
  textSkeleton: {
    height: 40,
    width: '100%',
    borderRadius: radius.full,
    backgroundColor: colors.skeleton,
  },
});