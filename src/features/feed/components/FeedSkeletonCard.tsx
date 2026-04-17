import { radius, spacing } from '@/src/shared/theme';
import { ShimmerBlock } from '@/src/shared/ui/ShimmerBlock';
import { StyleSheet, View } from 'react-native';

export const FeedSkeletonCard = () => {
  return (
    <View style={styles.card}>
      <View style={styles.userRow}>
        <ShimmerBlock style={styles.avatar} />
        <ShimmerBlock style={styles.userName} />
      </View>

      <ShimmerBlock style={styles.cover} />

      <View style={styles.content}>
        <ShimmerBlock style={styles.title} />
        <ShimmerBlock style={styles.preview} />

        <View style={styles.actionsRow}>
          <ShimmerBlock style={styles.action} />
          <ShimmerBlock style={styles.action} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
  },

  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
  },

  avatar: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
  },

  userName: {
    width: 118,
    height: 20,
    borderRadius: radius.full,
    marginLeft: spacing.md,
  },

  cover: {
    width: '100%',
    aspectRatio: 1,
  },

  content: {
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },

  title: {
    width: 148,
    height: 24,
    borderRadius: radius.full,
    marginBottom: spacing.sm,
  },

  preview: {
    width: '100%',
    height: 44,
    borderRadius: 22,
  },

  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: spacing.lg,
    gap: spacing.sm,
  },

  action: {
    width: 63,
    height: 36,
    borderRadius: radius.full,
  },
});