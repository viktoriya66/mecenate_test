import { InfiniteData, useMutation, useQueryClient } from '@tanstack/react-query';
import { postsService } from '../../../services/api/posts.service';
import { PostDetailResponse, PostsResponse } from '../../../shared/types/common';
import { markPostLikeUpdateAsLocal } from './realtimeLikeGuards';

export const useTogglePostLike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (postId: string) => postsService.togglePostLike(postId),

    onMutate: async (postId) => {
      markPostLikeUpdateAsLocal(postId);
      await queryClient.cancelQueries({ queryKey: ['feed'] });
      await queryClient.cancelQueries({ queryKey: ['post', postId] });

      const previousFeedQueries = queryClient.getQueriesData<InfiniteData<PostsResponse>>({
        queryKey: ['feed'],
      });

      const previousPostQuery = queryClient.getQueryData<PostDetailResponse>([
        'post',
        postId,
      ]);

      queryClient.setQueriesData<InfiniteData<PostsResponse>>(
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

      queryClient.setQueryData<PostDetailResponse>(
        ['post', postId],
        (oldData) => {
          if (!oldData) return oldData;

          const currentPost = oldData.data.post;
          const nextIsLiked = !currentPost.isLiked;

          return {
            ...oldData,
            data: {
              ...oldData.data,
              post: {
                ...currentPost,
                isLiked: nextIsLiked,
                likesCount: nextIsLiked
                  ? currentPost.likesCount + 1
                  : Math.max(0, currentPost.likesCount - 1),
              },
            },
          };
        },
      );

      return {
        previousFeedQueries,
        previousPostQuery,
      };
    },

    onError: (_error, postId, context) => {
      context?.previousFeedQueries?.forEach(([queryKey, data]) => {
        queryClient.setQueryData(queryKey, data);
      });

      if (context?.previousPostQuery) {
        queryClient.setQueryData(['post', postId], context.previousPostQuery);
      }
    },
  });
};