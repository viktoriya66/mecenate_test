import { Image } from 'expo-image';
import { View } from 'react-native';

type AvatarProps = {
  uri: string;
  size?: number;
};

export const Avatar = ({ uri, size = 40 }: AvatarProps) => {
  return (
    <View
      style={{
          width: size,
          height: size,
          borderRadius: size / 2,
        }}
    >
      <Image
        source={{ uri }}
        style={{
          width: size,
          height: size,
          borderRadius: size / 2,
        }}
      />
    </View>
  );
};