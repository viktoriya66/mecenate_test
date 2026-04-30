import { colors, typography } from '@/src/shared/theme';
import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type PostTextBlockProps = {
  title: string;
  text: string;
  mode?: 'feed' | 'detail';
};

const COLLAPSED_LINES = 2;
const EXPANDED_LINES = 9;
const COLLAPSED_HEIGHT = 44;

export const PostTextBlock = ({
  title,
  text,
  mode = 'feed',
}: PostTextBlockProps) => {
  const isFeedMode = mode === 'feed';

  const [shouldShowExpandButton, setShouldShowExpandButton] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMeasured, setIsMeasured] = useState(false);

  useEffect(() => {
    setIsExpanded(false);
    setShouldShowExpandButton(false);
    setIsMeasured(false);
  }, [title, text, mode]);

  const handleExpand = () => {
    setIsExpanded(true);
  };

  return (
    <View>
      <Text style={styles.title} numberOfLines={2}>
        {title}
      </Text>

      <View
        style={[
          styles.textWrap,
          isFeedMode && !isExpanded && styles.textWrapCollapsed,
        ]}
      >
        <Text
          style={styles.text}
          numberOfLines={
            isFeedMode ? (isExpanded ? EXPANDED_LINES : COLLAPSED_LINES) : undefined
          }
        >
          {text}
        </Text>

        {isFeedMode && !isExpanded && shouldShowExpandButton && (
          <View style={styles.expandInlineWrap} pointerEvents="box-none">
            <LinearGradient
              colors={['rgba(255,255,255,0)', colors.surface]}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.expandInlineFade}
              pointerEvents="none"
            />

            <Pressable onPress={handleExpand} style={styles.expandInlineButton}>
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

        {isFeedMode && !isMeasured && (
          <Text
            style={styles.textMeasure}
            onTextLayout={(event) => {
              setShouldShowExpandButton(event.nativeEvent.lines.length > COLLAPSED_LINES);
              setIsMeasured(true);
            }}
          >
            {text}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    ...typography.cardTitle,
    color: colors.textPrimary,
    marginBottom: 8,
  },

  textWrap: {
    position: 'relative',
  },

  textWrapCollapsed: {
    overflow: 'hidden',
    maxHeight: COLLAPSED_HEIGHT,
  },

  text: {
    ...typography.postText,
    color: colors.textPrimary,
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

  textMeasure: {
    ...typography.postText,
    position: 'absolute',
    opacity: 0,
    zIndex: -1,
    left: 0,
    right: 0,
  },
});