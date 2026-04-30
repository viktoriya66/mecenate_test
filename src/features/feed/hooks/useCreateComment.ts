import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsService } from '@/src/services/api/posts.service';

type CreateCommentParams = {
  postId: string;
  text: string;
};

export const useCreateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ postId, text }: CreateCommentParams) =>
      postsService.createComment(postId, { text }),

    // onSuccess: (_data, variables) => {
    //   queryClient.invalidateQueries({
    //     queryKey: ['post-comments', variables.postId],
    //   });

    //   queryClient.invalidateQueries({
    //     queryKey: ['post', variables.postId],
    //   });

    //   queryClient.invalidateQueries({
    //     queryKey: ['feed'],
    //   });
    // },
  });
};