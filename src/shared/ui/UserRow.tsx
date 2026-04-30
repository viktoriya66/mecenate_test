import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme';
import { Avatar } from './Avatar';

type UserRowProps = {
  avatarUrl: string;
  name: string;
  subtitle?: string;
};

export const UserRow = ({ avatarUrl, name, subtitle }: UserRowProps) => {
  return (
    <View style={[styles.container, subtitle && styles.commentsContainer]}>
      <Avatar uri={avatarUrl} size={40} />

      <View style={styles.content}>
        <Text numberOfLines={1} style={styles.name}>
          {name}
        </Text>
        {subtitle ? (
          <Text numberOfLines={1} style={styles.subtitle}>
            {subtitle}
          </Text>
        ) : null} 
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: spacing.md,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    backgroundColor: colors.surface,
  },
  commentsContainer: {
    paddingTop: spacing.sm,
    paddingBottom: spacing.sm,
    paddingLeft: 0,
    paddingRight: spacing.md,
  },
  content: {
    flex: 1,
    marginLeft: spacing.md,
    justifyContent: 'center',
  },
  name: {
    ...typography.userName,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    fontFamily: 'Manrope_500Medium',
    flex: 1
  },
});