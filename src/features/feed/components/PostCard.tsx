import { useTogglePostLike } from '@/src/features/feed/hooks/useTogglePostLike';
import { colors, radius, spacing, typography } from '@/src/shared/theme';
import { Post } from '@/src/shared/types/common';
import { PrimaryButton } from '@/src/shared/ui/PrimaryButton';
import { UserRow } from '@/src/shared/ui/UserRow';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Image as ExpoImage } from 'expo-image';
import { Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { PostCardSkeletonText } from './PostCardSkeletonText';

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

    const renderActionButton = ({
        IconComponent,
        iconName,
        count,
        active = false,
        onPress,
    }: {
        IconComponent: typeof FontAwesome | typeof MaterialCommunityIcons;
        iconName: string;
        count: number;
        active?: boolean;
        onPress: () => void;
    }) => {
        return (
            <Pressable
                onPress={(event) => {
                    event.stopPropagation();
                    onPress();
                }}
                style={({ pressed }) => [
                    styles.action,
                    active && styles.actBgLiked,
                    pressed && !active && styles.actBgPressed,
                    pressed && active && styles.actBgLikedPressed,
                ]}
            >
                <IconComponent
                    name={iconName as never}
                    size={19}
                    color={active ? colors.surface : colors.icon}
                />

                <Text
                    style={[
                        styles.actionText,
                        active && styles.actTextLiked,
                    ]}
                >
                    {count}
                </Text>
            </Pressable>
        );
    };

    const [shouldShowExpandButton, setShouldShowExpandButton] = useState(false);
    const [isPreviewExpanded, setIsPreviewExpanded] = useState(false);
    const [isPreviewMeasured, setIsPreviewMeasured] = useState(false);

    useEffect(() => {
        setIsPreviewExpanded(false);
    }, [post.id, post.preview]);

    const handleExpandPreview = () => {
        setIsPreviewExpanded(true);
    };

    return (
        <Pressable style={styles.card} onPress={onPress}>
            <UserRow avatarUrl={post.author.avatarUrl} name={post.author.displayName} />

            <View style={styles.coverWrapper}>
                <ExpoImage
                    source={{ uri: post.coverUrl }}
                    style={styles.cover}
                    contentFit="cover"
                    cachePolicy="memory-disk"
                    transition={120}
                    blurRadius={isPaid ? 50 : 0}/>

                {isPaid && (
                    <View style={styles.paidOverlay}>
                        <ExpoImage
                            source={require('../../../../assets/icons/donate.svg')}
                            style={styles.donate}
                        />

                        <Text style={styles.paidText}>
                            Контент скрыт пользователем.{'\n'}Доступ откроется после доната
                        </Text>

                        <View style={styles.donateButtonWrap}>
                            <PrimaryButton title="Отправить донат" onPress={() => { }} />
                        </View>
                    </View>
                )}
            </View>

            <View style={styles.content}>
                {!isPaid ? (
                    <View>
                        <Text style={styles.title} numberOfLines={2}>
                            {post.title}
                        </Text>

                        <View
                            style={[
                                styles.previewWrap,
                                !isPreviewExpanded && styles.previewWrapCollapsed,
                            ]}
                        >
                            <Text
                                style={styles.preview}
                                numberOfLines={isPreviewExpanded ? 9 : 2}
                            >
                                {post.preview}
                            </Text>

                            {!isPreviewExpanded && shouldShowExpandButton && (
                                <View style={styles.expandInlineWrap} pointerEvents="box-none">
                                    <LinearGradient
                                        colors={['rgba(255,255,255,0)', colors.surface]}
                                        start={{ x: 0, y: 0.5 }}
                                        end={{ x: 1, y: 0.5 }}
                                        style={styles.expandInlineFade}
                                        pointerEvents="none"
                                    />

                                    <Pressable
                                        onPress={(event) => {
                                            event.stopPropagation();
                                            handleExpandPreview();
                                        }}
                                        style={styles.expandInlineButton}
                                    >
                                        {({ pressed }) => (
                                            <Text
                                                style={[
                                                    styles.expandInlineText,
                                                    pressed && styles.expandInlineTextPressed,
                                                ]}
                                            >
                                                Показать еще
                                            </Text>
                                        )}
                                    </Pressable>
                                </View>
                            )}

                            {!isPreviewMeasured && (
                                <Text
                                    style={styles.previewMeasure}
                                    onTextLayout={(event) => {
                                        setShouldShowExpandButton(event.nativeEvent.lines.length > 2);
                                        setIsPreviewMeasured(true);
                                    }}
                                >
                                    {post.preview}
                                </Text>
                            )}
                        </View>
                    </View>
                ) : (
                    <PostCardSkeletonText />
                )}

                {!isPaid && (
                    <View style={styles.actionsRow}>
                        {renderActionButton({
                            IconComponent: FontAwesome,
                            iconName: post.isLiked ? 'heart' : 'heart-o',
                            count: post.likesCount,
                            active: post.isLiked,
                            onPress: handleLikePress,
                        })}

                        {renderActionButton({
                            IconComponent: MaterialCommunityIcons,
                            iconName: 'chat',
                            count: post.commentsCount,
                            onPress: handleCommentsPress,
                        })}
                    </View>
                )}
            </View>
        </Pressable>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        overflow: 'hidden',
    },

    coverWrapper: {
        width: '100%',
        aspectRatio: 1,
        position: 'relative',
    },

    cover: {
        width: '100%',
        height: '100%',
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

    title: {
        ...typography.cardTitle,
        color: colors.textPrimary,
        marginBottom: spacing.sm,
    },

    preview: {
        ...typography.postText,
        color: colors.textPrimary,
    },

    actionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: spacing.lg,
        gap: spacing.sm,
    },

    action: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.actionBg,
        height: 36,
        width: 63,
        borderRadius: radius.full,
        gap: spacing.xs,
    },

    actionText: {
        ...typography.caption,
        fontSize: 13,
        lineHeight: 18,
        color: colors.textSecondary,
    },

    actBgLiked: {
        backgroundColor: colors.actionBgLiked,
    },

    actTextLiked: {
        color: colors.actionLikedText,
    },

    actBgPressed: {
        backgroundColor: colors.actionBgPressed,
    },

    actBgLikedPressed: {
        backgroundColor: colors.actionBgLikedPressed,
    },

    donate: {
        width: 42,
        height: 42,
    },

    previewWrap: {
        position: 'relative',
    },

    previewWrapCollapsed: {
        overflow: 'hidden',
        maxHeight: 44,
    },

    expandInlineWrap: {
        position: 'absolute',
        right: 0,
        bottom: 0,
        flexDirection: 'row',
        alignItems: 'flex-end',
    },

    expandInlineFade: {
        width: 35,
        height: 22,
    },

    expandInlineButton: {
        backgroundColor: colors.surface,
    },

    expandInlineText: {
        ...typography.postText,
        color: colors.button,
    },

    expandInlineTextPressed: {
        color: colors.buttonPressed,
    },

    previewMeasure: {
        ...typography.postText,
        position: 'absolute',
        opacity: 0,
        zIndex: -1,
        left: 0,
        right: 0,
    },
});