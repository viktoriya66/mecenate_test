import { colors, spacing, typography } from '@/src/shared/theme';
import { Comment } from '@/src/shared/types/common';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { CommentItem } from './CommentItem';

type PostCommentsSectionProps = {
  commentsCount: number;
  comments: Comment[];
};

export const PostCommentsSection = ({
  commentsCount,
  comments,
}: PostCommentsSectionProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.countText}>
          {commentsCount} комментария
        </Text>

        <Pressable onPress={() => {}}>
          {({ pressed }) => (
            <Text style={[styles.sortText, pressed && styles.sortTextPressed]}>
              Сначала новые
            </Text>
          )}
        </Pressable>
      </View>

      <View style={styles.list}>
        {comments.map((comment, index) => (
          <View
            key={comment.id}
            style={index !== comments.length - 1 ? styles.itemSpacing : undefined}
          >
            <CommentItem
            comment={comment}/>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: spacing.lg,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },

  countText: {
    ...typography.userName,
    color: colors.textSecondary,
    fontSize: 15,
    lineHeight: 20,
    fontFamily: 'Manrope_600SemiBold',
  },

  sortText: {
    ...typography.postText,
    color: colors.button,
  },

  sortTextPressed: {
    color: colors.buttonPressed,
  },

  list: {
    backgroundColor: colors.surface,
  },

  itemSpacing: {
    marginBottom: spacing.xs,
  },
});