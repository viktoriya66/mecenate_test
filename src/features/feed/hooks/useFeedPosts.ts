import { useInfiniteQuery } from '@tanstack/react-query';
import { postsService } from '../../../services/api/posts.service';
import { feedUiStore } from '../../../state/feedUiStore';

const FEED_LIMIT = 10;

export const useFeedPosts = () => {
  return useInfiniteQuery({
    queryKey: [
      'feed',
      {
        tier: feedUiStore.tier,
        simulateError: feedUiStore.simulateError,
      },
    ],
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) =>
      postsService.getPosts({
        limit: FEED_LIMIT,
        cursor: pageParam,
        tier: feedUiStore.tier,
        simulate_error: feedUiStore.simulateError,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.data.hasMore ? (lastPage.data.nextCursor ?? undefined) : undefined,
  });
};