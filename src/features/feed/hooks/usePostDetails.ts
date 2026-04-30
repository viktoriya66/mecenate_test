import { postsService } from '@/src/services/api/posts.service';
import { useQuery } from '@tanstack/react-query';

type UseGetPostParams = {
  postId?: string;
};

export const usePostDetails = ({ postId }: UseGetPostParams) => {
  return useQuery({
    queryKey: ['post', postId],
    queryFn: () => {
      if (!postId) {
        throw new Error('postId is required');
      }
      return postsService.getPost(postId);
    },
    enabled: Boolean(postId),
  });
};