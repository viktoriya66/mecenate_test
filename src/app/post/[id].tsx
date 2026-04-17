import { ScreenComponent } from '@/src/shared/ui/Screen';
import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../../shared/theme';

export default function PostDetailsStubScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <ScreenComponent>
      <View style={styles.container}>
        <Text style={styles.title}>Post details</Text>
        <Text style={styles.text}>Заглушка для поста с id: {id}</Text>
      </View>
    </ScreenComponent>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...typography.title,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  text: {
    ...typography.body,
    color: colors.textSecondary,
  },
});