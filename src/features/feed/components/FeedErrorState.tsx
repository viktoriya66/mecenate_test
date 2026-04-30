import { colors, spacing, typography } from '@/src/shared/theme';
import { PrimaryButton } from '@/src/shared/ui/PrimaryButton';
import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

type FeedErrorStateProps = {
  text: string;
  onRetry?: () => void;
};

export const FeedErrorState = ({ text, onRetry }: FeedErrorStateProps) => {
  return (
    <View style={styles.wrapper}>
        <Image style={styles.sticker} source={require('../../../../assets/images/sticker.png')}/>
        <Text style={styles.title}>Не удалось загрузить публикации</Text>
        <PrimaryButton title="Повторить" onPress={onRetry} />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg
  },
  sticker: {
    width: 112,
    height: 112
  },
  title: {
    ...typography.cardTitle,
    color: colors.textPrimary,
    paddingVertical: spacing.lg
  },
});