import { useTogglePostLike } from '@/src/features/feed/hooks/useTogglePostLike';
import { colors, spacing, typography } from '@/src/shared/theme';
import { Post } from '@/src/shared/types/common';
import { PrimaryButton } from '@/src/shared/ui/PrimaryButton';
import { UserRow } from '@/src/shared/ui/UserRow';
import { Image as ExpoImage } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PostCardSkeletonText } from './PostCardSkeletonText';
import { PostCover } from './PostCover';
import { PostTextBlock } from './PostTextBlock';
import { PostActionsRow } from './PostActionsRow';
import DonateIcon from '../../../../assets/icons/donate.svg';

type PostCardProps = {
    post: Post;
    onPress?: () => void;
};

export const PostCard = ({ post, onPress }: PostCardProps) => {
    const isPaid = post.tier === 'paid';
    const { mutate: toggleLike } = useTogglePostLike();

    const handleLikePress = () => {
        toggleLike(post.id);
    };

    const handleCommentsPress = () => { };

    return (
        <Pressable style={styles.card} onPress={onPress}>
            <UserRow avatarUrl={post.author.avatarUrl} name={post.author.displayName} />
            <PostCover coverUrl={post.coverUrl} isPaid={isPaid}>
                {isPaid && (
                    <View style={styles.paidOverlay}>
                        <DonateIcon width={42} height={42} />
                        <Text style={styles.paidText}>
                            Контент скрыт пользователем.{'\n'}Доступ откроется после доната
                        </Text>

                        <View style={styles.donateButtonWrap}>
                            <PrimaryButton title="Отправить донат" onPress={() => { }} />
                        </View>
                    </View>
                )}
            </PostCover>
            <View style={styles.content}>
                {!isPaid ? (
                    <PostTextBlock
                        title={post.title}
                        text={post.preview}
                        mode="feed"
                    />
                ) : (
                    <PostCardSkeletonText />
                )}

                {!isPaid && (
                    <PostActionsRow
                        isLiked={post.isLiked}
                        likesCount={post.likesCount}
                        commentsCount={post.commentsCount}
                        onLikePress={handleLikePress}
                        onCommentsPress={handleCommentsPress}
                    />
                )}
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        overflow: 'hidden',
        borderRadius: 12
    },

    paidOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(23, 26, 31, 0.38)',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: spacing.xl,
    },

    paidText: {
        ...typography.postText,
        color: colors.surface,
        fontFamily: 'Manrope_600SemiBold',
        marginTop: spacing.sm,
        marginBottom: 13,
    },

    donateButtonWrap: {
        width: 239,
    },

    content: {
        paddingTop: spacing.sm,
        paddingHorizontal: spacing.lg,
        paddingBottom: spacing.md,
    },

    actionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.lg,
        gap: spacing.sm,
    },

    donate: {
        width: 42,
        height: 42,
    },
});