export type PostTier = 'free' | 'paid';

export type FeedFilterValue = 'all' | 'free' | 'paid';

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

  export type PostDetailResponse = {
    ok: boolean;
    data: {
      post: Post;
    }
  }
  
  export type LikeResponse = {
    ok: boolean;
    data: {
      isLiked: boolean;
      likesCount: number;
    };
  };

  export type CommentsResponse = {
    ok: boolean;
    data: {
      comments: Comment[]; 
      nextCursor: string | null;  
      hasMore: boolean; 
    };
  };
  
  export type CommentCreatedResponse = {
    ok: boolean;
    data: {
      comment: Comment;
    };
  };
  
  export type GetPostsParams = {
    limit?: number;
    cursor?: string;
    tier?: PostTier;
    simulate_error?: boolean;
  };

  export type GetCommentsParams = {
    limit?: number;
    cursor?: string; 
  };
  
  export type CreateCommentBody = {  
    text: string; 
  };

  export type WsPingEvent = {
    type: 'ping';
  };
  
  export type WsLikeUpdatedEvent = {
    type: 'like_updated';
    postId: string;
    likesCount: number;
  };
  
  export type WsCommentAddedEvent = {
    type: 'comment_added';
    postId: string;
    comment: Comment;
  };
  
  export type WsEvent =
    | WsPingEvent
    | WsLikeUpdatedEvent
    | WsCommentAddedEvent;