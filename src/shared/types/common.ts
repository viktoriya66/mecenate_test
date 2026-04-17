export type PostTier = 'free' | 'paid';

export type Author = {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  subscribersCount: number;
  isVerified: boolean;
};

export type Post = {
  id: string;
  author: Author;
  title: string;
  body: string;
  preview: string;
  coverUrl: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  tier: PostTier;
  createdAt: string;
};

export type Comment = {
  id: string;
  postId: string;
  author: Author;
  text: string;
  createdAt: string;
};

export type PostsResponse = {
    ok: boolean;
    data: {
      posts: Post[];
      nextCursor: string | null;
      hasMore: boolean;
    };
  };
  
  export type LikeResponse = {
    ok: boolean;
    data: {
      isLiked: boolean;
      likesCount: number;
    };
  };
  
  export type GetPostsParams = {
    limit?: number;
    cursor?: string;
    tier?: PostTier;
    simulate_error?: boolean;
  };