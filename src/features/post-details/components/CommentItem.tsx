import { Comment } from '@/src/shared/types/common';
import { UserRow } from '@/src/shared/ui/UserRow';
import { StyleSheet, View } from 'react-native';
import { AnimatedLikeButton } from './AnimatedLikeButton';

type CommentItemProps = {
    comment: Comment;
    likesCount?: number;
    isLiked?: boolean;
    onLikePress?: () => void;
};

export const CommentItem = ({
    comment,
    likesCount = 2,
    isLiked = false,
    onLikePress = () => { },
}: CommentItemProps) => {
    return (
        <View style={styles.container}>
            <View style={styles.userRowWrap}>
                <UserRow
                    avatarUrl={comment.author.avatarUrl}
                    name={comment.author.displayName}
                    subtitle={comment.text}
                />
            </View>

            <View style={styles.actionWrap}>
                <AnimatedLikeButton
                    isLiked={isLiked}
                    likesCount={likesCount}
                    onPress={onLikePress}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row'
    },

    userRowWrap: {
        flex: 1,
    },

    actionWrap: {
        paddingVertical: 8,
        alignSelf: 'center'
    },
});