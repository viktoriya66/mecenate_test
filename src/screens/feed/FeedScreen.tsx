import { FeedErrorState } from '@/src/features/feed/components/FeedErrorState';
import { FeedSkeletonCard } from '@/src/features/feed/components/FeedSkeletonCard';
import { PostCard } from '@/src/features/feed/components/PostCard';
import { useFeedPosts } from '@/src/features/feed/hooks/useFeedPosts';
import { colors, spacing } from '@/src/shared/theme';
import { Post } from '@/src/shared/types/common';
import { ScreenComponent } from '@/src/shared/ui/Screen';
import { useRouter } from 'expo-router';
import { FlatList, RefreshControl, StyleSheet, View } from 'react-native';

export const FeedScreen = () => {
  const router = useRouter();

  const {
    data,
    isPending,
    isError,
    isRefetching,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFeedPosts();

  const posts = data?.pages.flatMap((page) => page.data.posts) ?? [];
  
//   const [listResetKey, setListResetKey] = useState(0);

//   useFocusEffect(
//     useCallback(() => {
//       setListResetKey((prev) => prev + 1);
//     }, [])
 // );
  
  const handleRefresh = async () => {
    await refetch();
   //setListResetKey((prev) => prev + 1);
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
        onPress={() => router.push(`/post/${item.id}`)}
      />
    );
  };

  if (isError) {
    return (
      <ScreenComponent>
        <FeedErrorState onRetry={handleRetry} />
      </ScreenComponent>
    );
  }

  if (isPending) {
    return (
      <ScreenComponent>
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
      <FlatList
        //key={listResetKey}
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
};

const styles = StyleSheet.create({
  content: {
    paddingVertical: spacing.lg,
    paddingBottom: spacing.xxxl,
  },
  separator: {
    height: spacing.lg,
  },
});