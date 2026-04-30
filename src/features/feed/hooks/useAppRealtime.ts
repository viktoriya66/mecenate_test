import { useEffect, useRef } from 'react';
import { InfiniteData, useQueryClient } from '@tanstack/react-query';
import { sessionStore } from '@/src/state/sessionStore';
import {
  CommentsResponse,
  PostDetailResponse,
  PostsResponse,
  WsEvent,
} from '@/src/shared/types/common';
import { shouldIgnoreLikeUpdate } from './realtimeLikeGuards';

const WS_URL = process.env.EXPO_PUBLIC_WS_URL;

if (!WS_URL) {
  throw new Error('EXPO_PUBLIC_WS_URL is not defined');
}

export const useAppRealtime = () => {
  const queryClient = useQueryClient();
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let isUnmounted = false;

    const connect = () => {
      const token = sessionStore.userUuid;
      const ws = new WebSocket(`${WS_URL}?token=${token}`);
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const message: WsEvent = JSON.parse(event.data);
          if (message.type === 'ping') {
            return;
          }
          if (message.type === 'like_updated') {
            const { postId, likesCount } = message;

            if (shouldIgnoreLikeUpdate(postId)) {
              return;
            }

            queryClient.setQueryData<PostDetailResponse>(
              ['post', postId],
              (oldData) => {
                if (!oldData) {
                  return oldData;
                }
                return {
                  ...oldData,
                  data: {
                    ...oldData.data,
                    post: {
                      ...oldData.data.post,
                      likesCount,
                    },
                  },
                };
              },
            );

            queryClient.setQueriesData<InfiniteData<PostsResponse>>(
              { queryKey: ['feed'] },
              (oldData) => {
                if (!oldData) {
                  return oldData;
                }
                return {
                  ...oldData,
                  pages: oldData.pages.map((page) => ({
                    ...page,
                    data: {
                      ...page.data,
                      posts: page.data.posts.map((post) =>
                        post.id === postId
                          ? {
                              ...post,
                              likesCount,
                            }
                          : post,
                      ),
                    },
                  })),
                };
              },
            );
            return;
          }

          if (message.type === 'comment_added') {
            const { postId, comment } = message;
            queryClient.setQueryData<InfiniteData<CommentsResponse>>(
              ['post-comments', postId],
              (oldData) => {
                if (!oldData || oldData.pages.length === 0) {
                  return oldData;
                }            
                const alreadyExists = oldData.pages.some((page) =>
                  page.data.comments.some((item) => item.id === comment.id),
                );           
                if (alreadyExists) {
                  return oldData;
                }           
                const lastPageIndex = oldData.pages.length - 1; 
                return {
                  ...oldData,
                  pages: oldData.pages.map((page, index) => {
                    if (index !== lastPageIndex) {
                      return page;
                    }
                    return {
                      ...page,
                      data: {
                        ...page.data,
                        comments: [...page.data.comments, comment],
                      },
                    };
                  }),
                };
              },
            );

            queryClient.setQueryData<PostDetailResponse>(
              ['post', postId],
              (oldData) => {
                if (!oldData) {
                  return oldData;
                }
                return {
                  ...oldData,
                  data: {
                    ...oldData.data,
                    post: {
                      ...oldData.data.post,
                      commentsCount: oldData.data.post.commentsCount + 1,
                    },
                  },
                };
              },
            );

            queryClient.setQueriesData<InfiniteData<PostsResponse>>(
              { queryKey: ['feed'] },
              (oldData) => {
                if (!oldData) {
                  return oldData;
                }
                return {
                  ...oldData,
                  pages: oldData.pages.map((page) => ({
                    ...page,
                    data: {
                      ...page.data,
                      posts: page.data.posts.map((post) =>
                        post.id === postId
                          ? {
                              ...post,
                              commentsCount: post.commentsCount + 1,
                            }
                          : post,
                      ),
                    },
                  })),
                };
              },
            );
          }
        } catch (error) {
          console.warn('WS parse error:', error);
        }
      };

      ws.onerror = () => {
        ws.close();
      };

      ws.onclose = () => {
        if (isUnmounted) {
          return;
        }
        reconnectTimeoutRef.current = setTimeout(() => {
          connect();
        }, 2000);
      };
    };

    connect();

    return () => {
      isUnmounted = true;
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [queryClient]);
};