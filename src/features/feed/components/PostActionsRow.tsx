import { spacing } from '@/src/shared/theme';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, View } from 'react-native';
import { ActionButton } from './ActionButton';

type PostActionsRowProps = {
  isLiked: boolean;
  likesCount: number;
  commentsCount: number;
  onLikePress: () => void;
  onCommentsPress: () => void;
};

export const PostActionsRow = ({
  isLiked,
  likesCount,
  commentsCount,
  onLikePress,
  onCommentsPress,
}: PostActionsRowProps) => {
  return (
    <View style={styles.actionsRow}>
      <ActionButton
        IconComponent={FontAwesome}
        iconName={isLiked ? 'heart' : 'heart-o'}
        count={likesCount}
        active={isLiked}
        onPress={onLikePress}
      />

      <ActionButton
        IconComponent={MaterialCommunityIcons}
        iconName="chat"
        count={commentsCount}
        onPress={onCommentsPress}
        isComment
      />
    </View>
  );
};

const styles = StyleSheet.create({
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.lg
  },
});