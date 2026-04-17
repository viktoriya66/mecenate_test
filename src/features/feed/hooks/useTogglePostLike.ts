import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsService } from '../../../services/api/posts.service';
import { PostsResponse } from '../../../shared/types/common';

type InfiniteFeedData = {
  pages: PostsResponse[];
  pageParams: Array<string | undefined>;
};

export const useTogglePostLike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: string) => postsService.togglePostLike(postId),

    onMutate: async (postId) => {
      await queryClient.cancelQueries({ queryKey: ['feed'] });

      const previousQueries = queryClient.getQueriesData<InfiniteFeedData>({
        queryKey: ['feed'],
      });

      queryClient.setQueriesData<InfiniteFeedData>(
        { queryKey: ['feed'] },
        (oldData) => {
          if (!oldData) return oldData;

          return {
            ...oldData,
            pages: oldData.pages.map((page) => ({
              ...page,
              data: {
                ...page.data,
                posts: page.data.posts.map((post) => {
                  if (post.id !== postId) {
                    return post;
                  }

                  const nextIsLiked = !post.isLiked;

                  return {
                    ...post,
                    isLiked: nextIsLiked,
                    likesCount: nextIsLiked
                      ? post.likesCount + 1
                      : Math.max(0, post.likesCount - 1),
                  };
                }),
              },
            })),
          };
        },
      );

      return { previousQueries };
    },

    onError: (_error, _postId, context) => {
      context?.previousQueries?.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['feed'] });
    },
  });
};