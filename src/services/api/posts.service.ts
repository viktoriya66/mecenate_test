import {
    GetPostsParams,
    LikeResponse,
    PostsResponse,
} from '../../shared/types/common';
import { apiRequest } from './client';

class PostsService {
  async getPosts(params: GetPostsParams = {}): Promise<PostsResponse> {
    return apiRequest<PostsResponse>('/posts', {
      method: 'GET',
      query: params,
    });
  }

  async togglePostLike(postId: string): Promise<LikeResponse> {
    return apiRequest<LikeResponse>(`/posts/${postId}/like`, {
      method: 'POST',
    });
  }
}

export const postsService = new PostsService();