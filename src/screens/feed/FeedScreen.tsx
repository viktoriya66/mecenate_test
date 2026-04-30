import { FeedErrorState } from '@/src/features/feed/components/FeedErrorState';
import { FeedFilterTabs } from '@/src/features/feed/components/FeedFilterTabs';
import { FeedSkeletonCard } from '@/src/features/feed/components/FeedSkeletonCard';
import { PostCard } from '@/src/features/feed/components/PostCard';
import { useFeedPosts } from '@/src/features/feed/hooks/useFeedPosts';
import { colors, spacing } from '@/src/shared/theme';
import { Post } from '@/src/shared/types/common';
import { ScreenComponent } from '@/src/shared/ui/Screen';
import { useRouter } from 'expo-router';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';
import { observer } from 'mobx-react-lite';
import { feedUiStore } from '@/src/state/feedUiStore';

export const FeedScreen = observer(() => {
  const router = useRouter();

  const filter = feedUiStore.filter;
  const tier = filter === 'all' ? undefined : filter;
  const {
    data,
    isPending,
    isError,
    isRefetching,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFeedPosts({ tier });

  const posts = data?.pages.flatMap((page) => page.data.posts) ?? [];

  const handleRefresh = async () => {
    await refetch();
  };

  const handleRetry = async () => {
    await refetch();
  };

  const handleEndReached = () => {
    if (!hasNextPage || isFetchingNextPage || isPending) {
      return;
    }

    fetchNextPage();
  };

  const renderItem = ({ item }: { item: Post }) => {
    return (
      <PostCard
        post={item}
        onPress={() => {item.tier !== 'paid' && router.push(`/post/${item.id}`)}}
      />
    );
  };

  if (isError) {
    return (
      <ScreenComponent>
        <FeedErrorState
          text={"Не удалось загрузить публикации"}
          onRetry={handleRetry} />
      </ScreenComponent>
    );
  }

  if (isPending) {
    return (
      <ScreenComponent>
        <FeedFilterTabs
          value={filter}
          onChange={(value) => feedUiStore.setFilter(value)} />
        <FlatList
          data={[1, 2, 3]}
          keyExtractor={(item) => String(item)}
          renderItem={() => <FeedSkeletonCard />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </ScreenComponent>
    );
  }

  return (
    <ScreenComponent>
      <FeedFilterTabs
        value={filter}
        onChange={(value) => feedUiStore.setFilter(value)} />
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        onEndReached={handleEndReached}
        onEndReachedThreshold={0.4}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={handleRefresh}
            tintColor={colors.accent}
          />
        }
      />
    </ScreenComponent>
  );
});

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.lg,
    paddingBottom: spacing.lg,
  },
  separator: {
    height: spacing.lg,
  },
});