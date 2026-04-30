import { useInfiniteQuery } from '@tanstack/react-query';
import { postsService } from '@/src/services/api/posts.service';

const COMMENTS_LIMIT = 20;

type UsePostCommentsParams = {
  postId?: string;
};

export const usePostComments = ({ postId }: UsePostCommentsParams) => {
  return useInfiniteQuery({
    queryKey: ['post-comments', postId],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) => {
      if (!postId) {
        throw new Error('postId is required');
      }

      return postsService.getComments(postId, {
        limit: COMMENTS_LIMIT,
        cursor: pageParam,
      });
    },
    getNextPageParam: (lastPage) =>
      lastPage.data.hasMore ? (lastPage.data.nextCursor ?? undefined) : undefined,
    enabled: Boolean(postId),
  });
};