import {
  CommentCreatedResponse,
  CommentsResponse,
  CreateCommentBody,
  GetCommentsParams,
    GetPostsParams,
    LikeResponse,
    PostDetailResponse,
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

  async getPost(postId: string):Promise<PostDetailResponse>{
    return apiRequest<PostDetailResponse>(`/posts/${postId}`, {
      method: 'GET',
    });
  }

  async togglePostLike(postId: string): Promise<LikeResponse> {
    return apiRequest<LikeResponse>(`/posts/${postId}/like`, {
      method: 'POST',
    });
  }

  async getComments(postId: string, params: GetCommentsParams = {}): Promise<CommentsResponse> {
    return apiRequest<CommentsResponse>(`/posts/${postId}/comments`, {
      method: 'GET',
      query: params,
    });
  }

  async createComment(postId: string, body: CreateCommentBody): Promise<CommentCreatedResponse> {
    return apiRequest<CommentCreatedResponse>(`/posts/${postId}/comments`, {
      method: 'POST',
      body,
    });
  }
}

export const postsService = new PostsService();