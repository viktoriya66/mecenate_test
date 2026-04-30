import { Image as ExpoImage } from 'expo-image';
import { StyleSheet, View } from 'react-native';

type PostCoverProps = {
  coverUrl: string;
  isPaid?: boolean;
  children?: React.ReactNode;
};

export const PostCover = ({ coverUrl, isPaid, children }: PostCoverProps) => {
  return (
    <View style={styles.coverWrapper}>
      <ExpoImage
        source={{ uri: coverUrl }}
        style={styles.cover}
        contentFit="cover"
        cachePolicy="memory-disk"
        transition={120}
        blurRadius={isPaid ? 50 : 0}
      />

      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  coverWrapper: {
    width: '100%',
    aspectRatio: 1,
    position: 'relative',
  },

  cover: {
    width: '100%',
    height: '100%',
  },
});