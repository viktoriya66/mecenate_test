import { useInfiniteQuery } from '@tanstack/react-query';
import { postsService } from '../../../services/api/posts.service';
import { feedUiStore } from '../../../state/feedUiStore';
import { PostTier } from '@/src/shared/types/common';

const FEED_LIMIT = 10;

type UseFeedPostsParams = {
  tier?: PostTier;
};

export const useFeedPosts = ({ tier }: UseFeedPostsParams) => {
  return useInfiniteQuery({
    queryKey: ['feed', { tier }],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) =>
      postsService.getPosts({
        limit: FEED_LIMIT,
        cursor: pageParam,
        tier,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.data.hasMore ? (lastPage.data.nextCursor ?? undefined) : undefined,
  });
};