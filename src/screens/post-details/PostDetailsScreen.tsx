import { ScreenComponent } from '@/src/shared/ui/Screen';
import { useLocalSearchParams } from 'expo-router';
import { observer } from 'mobx-react-lite';
import { StyleSheet, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import { colors, spacing } from '../../shared/theme';
import { UserRow } from '@/src/shared/ui/UserRow';
import { usePostDetails } from '@/src/features/feed/hooks/usePostDetails';
import { FeedErrorState } from '@/src/features/feed/components/FeedErrorState';
import { FeedSkeletonCard } from '@/src/features/feed/components/FeedSkeletonCard';
import { PostCover } from '@/src/features/feed/components/PostCover';
import { PostTextBlock } from '@/src/features/feed/components/PostTextBlock';
import { PostActionsRow } from '@/src/features/feed/components/PostActionsRow';
import { useTogglePostLike } from '@/src/features/feed/hooks/useTogglePostLike';
import { usePostComments } from '@/src/features/feed/hooks/usePostComments';
import { PostCommentsSection } from '@/src/features/post-details/components/PostCommentsSection';
import { useCreateComment } from '@/src/features/feed/hooks/useCreateComment';
import { useState } from 'react';
import { CommentInput } from '../../features/post-details/components/CommentInput';

export const PostDetailsScreen = observer(() => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [commentText, setCommentText] = useState('');
  const { data, isPending, isError, refetch } = usePostDetails({
    postId: id,
  });

  const post = data?.data.post;

  const { mutate: toggleLike } = useTogglePostLike();

  const {
    data: commentsData,
    isPending: isCommentsPending,
    isError: isCommentsError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = usePostComments({ postId: id });

  const { mutate: createComment, isPending: isCreatingComment } = useCreateComment();

  const comments = commentsData?.pages.flatMap((page) => page.data.comments) ?? [];

  const handleLikePress = () => {
    if (!post) return;
    toggleLike(post.id);
  };

  const handleCommentsPress = () => { };

  const handleSendComment = () => {
    if (!id || !commentText.trim()) {
      return;
    }
    createComment(
      {
        postId: id,
        text: commentText.trim(),
      },
      {
        onSuccess: () => {
          setCommentText('');
        },
      },
    );
  };

  const handleLoadMoreComments = () => {
    if (!hasNextPage || isFetchingNextPage || isCommentsPending) {
      return;
    }
    fetchNextPage();
  };

  const handleScroll = (event: any) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;

    const paddingToBottom = 120;
    const isNearBottom =
      layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom;

    if (isNearBottom) {
      handleLoadMoreComments();
    }
  };

  const handleRetry = async () => {
    await refetch();
  };

  if (isError) {
    return (
      <ScreenComponent>
        <FeedErrorState
          text={"Не удалось загрузить публикацию"}
          onRetry={handleRetry} />
      </ScreenComponent>
    );
  }
  if (isPending) {
    return (
      <ScreenComponent>
        <View style={styles.content}>
          <FeedSkeletonCard />
        </View>
      </ScreenComponent>
    );
  }
  return (
    <ScreenComponent>
        <KeyboardAwareScrollView
          style={styles.flex}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          onScroll={handleScroll}
          scrollEventThrottle={16}
          bottomOffset={60}
        >
          {post && (
            <View>
              <UserRow
                avatarUrl={post.author.avatarUrl}
                name={post.author.displayName}
              />

              <PostCover coverUrl={post.coverUrl} />

              <View style={styles.textBlock}>
                <PostTextBlock
                  title={post.title}
                  text={post.body || post.preview}
                  mode="detail"
                />

                <PostActionsRow
                  isLiked={post.isLiked}
                  likesCount={post.likesCount}
                  commentsCount={post.commentsCount}
                  onLikePress={handleLikePress}
                  onCommentsPress={handleCommentsPress}
                />

                <PostCommentsSection
                  commentsCount={post.commentsCount}
                  comments={comments}
                />
              </View>
              <CommentInput
                value={commentText}
                onChangeText={setCommentText}
                onSend={handleSendComment}
                disabled={isCreatingComment}
              />
            </View>
          )}
        </KeyboardAwareScrollView>
    </ScreenComponent>
  );
});

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.lg,
  },
  textBlock: {
    paddingTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
});